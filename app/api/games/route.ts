import { NextRequest, NextResponse } from "next/server";
import type { Game } from "@/lib/games";

// The shape RAWG sends us 
type RawgGame = {
  id: number;
  name: string;
  released: string | null;
  genres: { name: string }[] | null;
  platforms: { platform: { name: string } }[] | null;
};

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q")?.trim();

  if (!search) {
    return NextResponse.json({ error: "Missing search query" }, { status: 400 });
  }

  const apiKey = process.env.RAWG_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Missing RAWG API key" }, { status: 500 });
  }

  const url = `https://api.rawg.io/api/games?key=${apiKey}&search=${encodeURIComponent(search)}&page_size=10`;
  const response = await fetch(url);

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch from RAWG API" }, { status: response.status });
  }

  const data = await response.json();

  // Convert RAWG's format into OUR format (the Game type)
  const games: Game[] = data.results.map((game: RawgGame) => ({
    id: String(game.id),                                          
    title: game.name,                                             
    genre: game.genres?.[0]?.name ?? "Game",                      
    year: game.released ? Number(game.released.slice(0, 4)) : 0,  
    platforms: game.platforms?.map((p) => p.platform.name) ?? [], 
  }));

  return NextResponse.json(games);
}