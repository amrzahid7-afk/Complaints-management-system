import axios from "axios";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { Axios } from "../Axios";

const baseURL = "http://127.0.0.1:8000/api/v1";
export const Auth = createContext({});

export default function AuthProvider({ children }) {
  const [role, setRole] = useState();
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  const cookie = new Cookies();
  const nav = useNavigate();

  async function login(form) {
    console.log(form);
    try {
      !error && setLoading(true);
      let res = await axios.post(
        `${baseURL}/login`,
        { email: form.email, password: form.password },
        {
          headers: { Accept: "application/json" },
        }
      );
      console.log(res);
      setLoading(false);
      const token = res.data.data.token;
      const userDetails = res.data.data;
      cookie.set("Bearer", token, { path: "/" });
      cookie.set("user", userDetails, { path: "/" });
      console.log(userDetails);
      window.location.pathname =
        userDetails.role === "super_admin"
          ? "/super_admin"
          : userDetails.role === "supervisor"
          ? "/supervisor"
          : "employee";
    } catch (e) {
      setLoading(false);
      console.log(e);
      setError(e.response.data.status.message);
    }
  }

  const sendVerifyCode = async (email) => {
    setLoading("resend");
    const api =
      role === "admin"
        ? "/admin/SendForgetPasswordCodeAdmin"
        : "/supervisor/send_passcode";
    setEmail(email);
    try {
      await axios.post(`${baseURL}${api}`, { email: email });
      setLoading(null);
      nav("/login/verifyCode");
    } catch (e) {
      console.log(e);
      setLoading(null);
      setError(e.response.data.errors);
    }
  };

  const verification = async (code) => {
    setLoading("verify");
    const api =
      role === "admin"
        ? "/admin/VerifyPasswordCodeAdmin"
        : "/supervisor/verify_passcode";
    try {
      let res = await axios.post(`${baseURL}${api}`, {
        email: email,
        code: code,
      });
      setLoading(null);
      console.log(res);
      role === "admin"
        ? nav("/login/updatePass")
        : cookie.set("Bearer", res.data.data.token, { path: "/" });
      const userDetails = res.data.data.supervisor_data;
      console.log(userDetails);
      cookie.set("user", userDetails, { path: "/" });
      window.location.pathname = "/super";
    } catch (e) {
      console.log(e);
      setLoading(null);
    }
  };

  const UpdatePassword = async (password, passwordConf) => {
    setLoading(true);
    try {
      await axios.post(`${baseURL}/admin/UpdatePasswordAdmin`, {
        email: email,
        password: password,
        password_confirmation: passwordConf,
      });
      setLoading(false);
      nav("/login");
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  };

  const Logout = async () => {
    setLoading(true);
    try {
      await Axios.post("logout");
      setLoading(false);
      window.location.pathname = "login";
      cookie.remove("Bearer", { path: "/" });
      cookie.remove("user", { path: "/" });
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  };

  return (
    <Auth.Provider
      value={{
        loading,
        error,
        email,
        setRole,
        login,
        sendVerifyCode,
        verification,
        UpdatePassword,
        Logout,
      }}
    >
      {" "}
      {children}{" "}
    </Auth.Provider>
  );
}

export const useAuth = () => {
  return useContext(Auth);
};
