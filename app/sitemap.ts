import { tools } from "./catalog";
export default function sitemap() {
  return [
    "",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
    ...tools.map((t) => "/app/" + t.slug),
  ].map((path) => ({ url: "https://spincult.net" + path }));
}
