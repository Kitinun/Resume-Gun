import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/ibm-plex-sans-thai/thai-400.css";
import "@fontsource/ibm-plex-sans-thai/thai-500.css";
import "@fontsource/ibm-plex-sans-thai/thai-600.css";
import "./index.css";
import Root from "./Root.jsx";

console.info(
  "%cKitinun Khonson%c\nFull Stack Developer — looking under the hood? Say hi: https://github.com/Kitinun",
  "font: 600 16px/1.6 system-ui; letter-spacing: -0.02em;",
  "font: 12px/1.6 ui-monospace, monospace; color: #8f8f8f;"
);

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <Root />
  </StrictMode>
);

// Production HTML is prerendered (prerender.mjs): hydrate it. The dev server serves an empty root.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
