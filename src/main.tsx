import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Site } from "./views/Site";
import "@fontsource-variable/outfit";
import "./styles/base.css";
import "./styles/motion.css";
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  </MotionConfig>,
);
import "./styles/scroll.css";
