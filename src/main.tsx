import React from "react";
import ReactDOM from "react-dom/client";
import "./style/main.css";
import App from "./App";

document.documentElement.classList.add("js");

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
