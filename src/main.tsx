import { createRoot } from "react-dom/client";
import "./globals.css";
import { FleetApp } from "./fleet-app";

createRoot(document.getElementById("root")!).render(<FleetApp />);
