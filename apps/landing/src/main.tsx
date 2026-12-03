import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { DemoCard } from "./components/demo-card";
import { Home } from "./pages/home";

const embedFlags =
  new URLSearchParams(window.location.search).get("embed") === "flags";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {embedFlags ? (
      <main
        aria-label="Switchboard flag demo"
        className="grid min-h-svh place-items-center"
      >
        <div className="w-full max-w-lg">
          <DemoCard />
        </div>
      </main>
    ) : (
      <Home />
    )}
  </StrictMode>,
);
