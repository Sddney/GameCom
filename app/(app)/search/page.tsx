import type { Metadata } from "next";
import { SearchGames } from "./SearchGames";

export const metadata: Metadata = { title: "Search · GameCom" };

// Page 2 of the design
export default function SearchPage() {
  return <SearchGames />;
}
