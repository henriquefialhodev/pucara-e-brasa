import { renderToString } from "react-dom/server";
import { App } from "./app";

export function render(language: string, page: string) {
  return renderToString(<App language={language} page={page} />);
}
