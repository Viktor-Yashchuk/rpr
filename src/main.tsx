import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App/App";
// import 'node_modules/modern-normalize/modern-normalize.css';
// import "modern-normalize";
import 'modern-normalize/modern-normalize.css';
import "./global.css"

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);