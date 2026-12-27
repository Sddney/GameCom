"use client";

import { useState } from "react";
import { useList } from "@/components/ListProvider";
import { RawgCredit } from "@/components/RawgCredit";
import { CardButton, GameCard, PixelLabel } from "@/components/ui";
import type { Game } from "@/lib/games";

export function SearchGames() {
  const [query, setQuery] = useState("");        
  const [searched, setSearched] = useState("");  
  const [results, setResults] = useState<Game[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">("idle");
  const { has, toggle } = useList();

  // Runs when the user presses Enter
  async function search() {
    const q = query.trim();
    if (!q) return;

    setSearched(q);
    setStatus("loading");

    try {
      const res = await fetch(`/api/games?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error("bad response");
      setResults(await res.json());
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="max-w-4xl">
      <form
        onSubmit={(e) => {
          e.preventDefault(); // stop the browser from reloading the page
          search();
        }}
      >
        <PixelLabel as="label">
          <span>Search for titles...</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value === "") setStatus("idle"); // box cleared -> hide results
            }}
            autoFocus
            className="mt-4 block h-14 w-full max-w-2xl rounded-full border-[3px] border-violet bg-white px-6 font-sans text-xl normal-case tracking-normal text-black outline-none transition-shadow focus:shadow-[0_0_0_4px_rgb(75_35_181/0.35)]"
          />
        </PixelLabel>
        <p className="mt-3 text-base text-white/50">Press Enter to search</p>
      </form>

      {status !== "idle" && (
        <ul className="mt-10 flex flex-col gap-5">
          {status === "loading" && <p className="text-lg text-white/60">Searching…</p>}
          {status === "error" && <p className="text-lg text-white/60">Couldn’t load games. Try again.</p>}
          {status === "done" && results.length === 0 && (
            <p className="text-lg text-white/60">No games match “{searched}”.</p>
          )}
          {status === "done" &&
            results.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                action={
                  <CardButton onClick={() => toggle(game)} label={`${has(game.id) ? "Remove" : "Add"} ${game.title}`}>
                    {has(game.id) ? "✓ In list" : "+ Add"}
                  </CardButton>
                }
              />
            ))}
        </ul>
      )}

      <RawgCredit />
    </section>
  );
}