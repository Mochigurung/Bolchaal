// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // <-- Import App.jsx, not routes
import "./styles/bolchaal.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);