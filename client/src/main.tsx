import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

console.log("MarketingPro application starting...");

const rootElement = document.getElementById("root");
console.log("Root element found:", !!rootElement);

// Added hot module replacement for improved development experience
if (import.meta.hot) {
  import.meta.hot.accept();
}

if (rootElement) {
  console.log("Rendering App to root element");
  createRoot(rootElement).render(<App />);
} else {
  console.error("Could not find root element to render application");
}