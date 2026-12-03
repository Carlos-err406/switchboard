import { createRoot } from "react-dom/client";
import "./styles.css";
import { DemoCard } from "./components/demo-card";

createRoot(document.getElementById("root")!).render(
  <div className="w-full max-w-lg">
    <DemoCard />
  </div>,
);
