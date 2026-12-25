import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "react-calendar/dist/Calendar.css";
import "./assets/bootstrap-5.3.8-dist/css/bootstrap.min.css";
import "./assets/bootstrap-5.3.8-dist/js/bootstrap.bundle.min.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);