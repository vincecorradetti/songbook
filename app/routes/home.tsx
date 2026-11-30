import type { Route } from "./+types/home";
import { Home as HomeComponent } from "~/components/Home/Home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "{scrapbook}'s Scrapbook" },
    { name: "description", content: "{scrapbook} Scrapbook" },
  ];
}

export default function Scrapbook() {
  return <HomeComponent />;
}
