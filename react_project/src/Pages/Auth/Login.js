import { Outlet } from "react-router-dom";
import { useAuth } from "../../Contexts/LoginContext";
import { Button, TextField, Typography } from "@mui/material";
import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, error } = useAuth();
  return (
    <div className="container-scroller">
      <div className="container-fluid page-body-wrapper full-page-wrapper">
        <div className="content-wrapper d-flex align-items-center auth px-0">
          <div className="row w-100 mx-0">
            <div className="mx-auto col-lg-4">
              <div className="auth-form-light text-left py-5 px-4 px-sm-5">
                <h4>Hello! let's get started</h4>
                <h6>Sign in to continue.</h6>
                <form
                  className="pt-3"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <TextField
                    label="Email"
                    variant="outlined"
                    type="email"
                    fullWidth
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                  <TextField
                    label="Password"
                    variant="outlined"
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                  <Button
                    variant="contained"
                    onClick={() => login(form)}
                    sx={{ mt: 2 }}
                  >
                    Sign In
                  </Button>
                  {error && (
                    <Typography variant="h6" color="error">
                      {error}
                    </Typography>
                  )}
                  {/* <div className="text-center mt-4 font-weight-light">
                    Don't have an account?
                    <a href="register" className="text-primary">
                      Create
                    </a>
                  </div> */}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
