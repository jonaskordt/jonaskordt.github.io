import React from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";

// Deployments remove the old files, so pages that were opened before cannot load
// the code of the projects anymore. Reload them once to get the new version.
window.addEventListener("vite:preloadError", () => {
  if (sessionStorage.getItem("reloaded")) return;
  sessionStorage.setItem("reloaded", "true");
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
