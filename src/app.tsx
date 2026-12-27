import { en } from "./content/en";
import { notFound, pt } from "./content/pt";
import { Home } from "./pages/home";
import { NotFound } from "./pages/not-found";

type AppProps = { language?: string; page?: string };

/** The values come from the attributes of #root, in each HTML file. */
export function App({ language, page }: AppProps) {
  if (page === "not-found") return <NotFound content={notFound} />;

  return <Home content={language === "en" ? en : pt} />;
}
