import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./Contexts/LoginContext";
import { createTheme, ThemeProvider } from "@mui/material";
import UserProvider from "./Contexts/UserDetails";

import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { CacheProvider } from "@emotion/react";

const rtlCache = createCache({
  key: "mui-rtl",
  stylisPlugins: [rtlPlugin],
});

// const theme = createTheme({
//   direction: "rtl",
// });
const theme = createTheme({
  palette: {
    primary: {
      main: "#0B5E3B",
    },
  },
  direction: "rtl",
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CacheProvider value={rtlCache}>
        <ThemeProvider theme={theme}>
          <AuthProvider>
            <UserProvider>
              <App />
            </UserProvider>
          </AuthProvider>
        </ThemeProvider>
      </CacheProvider>
    </BrowserRouter>
  </React.StrictMode>
);
