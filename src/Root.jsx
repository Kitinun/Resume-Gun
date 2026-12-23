import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import App from "./App.jsx";

/** The tree shared by the browser (main.jsx) and the build-time prerender (entry-server.jsx). */
const Root = () => (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </LazyMotion>
);

export default Root;
