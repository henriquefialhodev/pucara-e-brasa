import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./app";
import "./index.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("The page has no #root element");
}

// The build fills #root with HTML. In development it is empty.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
