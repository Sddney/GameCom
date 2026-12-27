"use client";

import Link from "next/link";
import { useList } from "@/components/ListProvider";
import { RawgCredit } from "@/components/RawgCredit";
import { CardButton, GameCard, PixelLabel } from "@/components/ui";

export function MyList() {
  const { games, remove } = useList();

  return (
    <section className="max-w-5xl">
      <PixelLabel>Your list</PixelLabel>

      <ul className="mt-6 flex flex-col gap-5">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            action={
              <CardButton onClick={() => remove(game.id)} label={`Remove ${game.title}`}>
                Remove
              </CardButton>
            }
          />
        ))}

        {/* Empty state mirrors the three blank rows in the design */}
        {games.length === 0 &&
          [0, 1, 2].map((i) => (
            <li key={i} className="flex min-h-24 items-center rounded-3xl bg-crimson-deep px-8 sm:min-h-28">
              {i === 0 && (
                <p className="text-lg text-white/60">
                  Nothing here yet.{" "}
                  <Link href="/search" className="text-white underline decoration-violet decoration-2 underline-offset-4">
                    Search for games
                  </Link>{" "}
                  to add some.
                </p>
              )}
            </li>
          ))}
      </ul>

      <RawgCredit />
    </section>
  );
}