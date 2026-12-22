import { createRoot } from "react-dom/client";
import { createSampleFleet } from "../lib/sample-data";
import "./globals.css";
import { FleetApp } from "./fleet-app";

const now = Date.now();
createRoot(document.getElementById("root")!).render(
  <FleetApp initial={createSampleFleet(now)} now={now} />,
);
