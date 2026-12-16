import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter, useLocation } from "react-router-dom";
import { StoreProvider } from "@shared/lib/store";
import App from "./App";
import "./index.css";
import PreviewSwitcher from "@shared/components/PreviewSwitcher";

// Static preview hosts (no server rewrites) use hash URLs; a real host uses clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

/** The staff admin is a preview with sample data: it skips the shop store, so it never reads the live catalogue. */
function Root() {
  const { pathname } = useLocation();
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  return admin ? <App /> : <StoreProvider><App /></StoreProvider>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <Root />
      <PreviewSwitcher />
    </Router>
  </React.StrictMode>,
);
