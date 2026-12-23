import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/ibm-plex-sans-thai/thai-400.css";
import "@fontsource/ibm-plex-sans-thai/thai-500.css";
import "@fontsource/ibm-plex-sans-thai/thai-600.css";
import "./index.css";
import App from "./App.jsx";

console.info(
  "%cKitinun Khonson%c\nFull Stack Developer — looking under the hood? Say hi: https://github.com/Kitinun",
  "font: 600 16px/1.6 system-ui; letter-spacing: -0.02em;",
  "font: 12px/1.6 ui-monospace, monospace; color: #8f8f8f;"
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>
);
