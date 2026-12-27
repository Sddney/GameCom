import type { Metadata } from "next";
import { GameCard, PixelLabel } from "@/components/ui";
import { GAMES } from "@/lib/games";

export const metadata: Metadata = { title: "Recommendations · GameCom" };

// Not designed in Canva yet – reuses the list styling with a few picks.
export default function RecommendationsPage() {
  const picks = GAMES.slice(0, 4);
  return (
    <section className="max-w-5xl">
      <PixelLabel>Recommendations</PixelLabel>
      <ul className="mt-6 flex flex-col gap-5">
        {picks.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </ul>
    </section>
  );
}
