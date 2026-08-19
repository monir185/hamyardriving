import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./assets/scss/global.scss";

import App from "./App";


import AuthProvider from "./context/AuthContext";
import { SubjectProvider } from "./context/SubjectContext";
import { HelmetProvider } from "react-helmet-async";
import { registerSW } from "virtual:pwa-register";

registerSW({
  immediate: true,
});
ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <HelmetProvider>
    <BrowserRouter>
      <AuthProvider>
        <SubjectProvider>
          <App />
        </SubjectProvider>
      </AuthProvider>
    </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);