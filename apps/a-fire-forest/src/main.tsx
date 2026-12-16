import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import PreviewSwitcher from "@shared/components/PreviewSwitcher";

// Static preview hosts (no server rewrites) use hash URLs; a real host uses clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      {/* StoreProvider (live catalogue + cart) is applied inside App for the public site only, so the admin makes no Supabase calls. */}
      <App />
      <PreviewSwitcher />
    </Router>
  </React.StrictMode>,
);
