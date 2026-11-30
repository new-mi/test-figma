import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/routes/App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);
