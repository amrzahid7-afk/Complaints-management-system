import axios from "axios";
import Cookies from "universal-cookie";

const baseURL = "http://127.0.0.1:8000/api/v1/";
const cookie = new Cookies();
const token = cookie.get("Bearer");

export const Axios = axios.create({
  baseURL: baseURL,
  headers: { Authorization: `Bearer ` + token },
});
