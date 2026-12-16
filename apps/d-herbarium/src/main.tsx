import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { StoreProvider } from "@shared/lib/store";
import App from "./App";
import "./index.css";
import PreviewSwitcher from "@shared/components/PreviewSwitcher";

// prefers-reduced-motion: in-page jumps scroll instantly instead of smoothly (CSS already stops animations).
if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (arg?: boolean | ScrollIntoViewOptions) {
    return original.call(this, typeof arg === "object" && arg ? { ...arg, behavior: "auto" } : arg);
  };
}

// Static preview hosts (no server rewrites) use hash URLs; a real host uses clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <StoreProvider>
        <App />
      </StoreProvider>
      <PreviewSwitcher />
    </Router>
  </React.StrictMode>,
);
