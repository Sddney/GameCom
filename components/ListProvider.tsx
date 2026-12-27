"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { Game } from "@/lib/games";

// The list is saved in the browser (localStorage) and now holds whole Game objects.
const STORAGE_KEY = "gamecom:list:v2"; // new name, so old id-only data is ignored
const EMPTY: Game[] = [];
const listeners = new Set<() => void>();
let cache: Game[] | null = null;

function read(): Game[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function write(next: Game[]) {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

type ListContextValue = {
  games: Game[];
  has: (id: string) => boolean;
  toggle: (game: Game) => void;
  remove: (id: string) => void;
};

const ListContext = createContext<ListContextValue | null>(null);

export function ListProvider({ children }: { children: React.ReactNode }) {
  const games = useSyncExternalStore(subscribe, read, () => EMPTY);

  const has = useCallback((id: string) => games.some((g) => g.id === id), [games]);
  const toggle = useCallback((game: Game) => {
    const cur = read();
    write(cur.some((g) => g.id === game.id) ? cur.filter((g) => g.id !== game.id) : [...cur, game]);
  }, []);
  const remove = useCallback((id: string) => write(read().filter((g) => g.id !== id)), []);

  return <ListContext value={{ games, has, toggle, remove }}>{children}</ListContext>;
}

export function useList() {
  const ctx = useContext(ListContext);
  if (!ctx) throw new Error("useList must be used inside <ListProvider>");
  return ctx;
}