// Placeholder catalogue – swap for a real API (e.g. RAWG, IGDB) later.
export type Game = {
  id: string;
  title: string;
  genre: string;
  year: number;
  platforms: string[];
};

export const GAMES: Game[] = [
  { id: "hollow-knight", title: "Hollow Knight", genre: "Metroidvania", year: 2017, platforms: ["PC", "Switch", "PS4", "Xbox"] },
  { id: "celeste", title: "Celeste", genre: "Platformer", year: 2018, platforms: ["PC", "Switch", "PS4", "Xbox"] },
  { id: "hades", title: "Hades", genre: "Roguelike", year: 2020, platforms: ["PC", "Switch", "PS5", "Xbox"] },
  { id: "stardew-valley", title: "Stardew Valley", genre: "Farming sim", year: 2016, platforms: ["PC", "Switch", "PS4", "Xbox", "Mobile"] },
  { id: "elden-ring", title: "Elden Ring", genre: "Action RPG", year: 2022, platforms: ["PC", "PS5", "Xbox"] },
  { id: "portal-2", title: "Portal 2", genre: "Puzzle", year: 2011, platforms: ["PC", "PS3", "Xbox 360"] },
  { id: "minecraft", title: "Minecraft", genre: "Sandbox", year: 2011, platforms: ["PC", "Switch", "PS4", "Xbox", "Mobile"] },
  { id: "the-witcher-3", title: "The Witcher 3: Wild Hunt", genre: "Action RPG", year: 2015, platforms: ["PC", "Switch", "PS5", "Xbox"] },
  { id: "dead-cells", title: "Dead Cells", genre: "Roguelike", year: 2018, platforms: ["PC", "Switch", "PS4", "Xbox", "Mobile"] },
  { id: "terraria", title: "Terraria", genre: "Sandbox", year: 2011, platforms: ["PC", "Switch", "PS4", "Xbox", "Mobile"] },
  { id: "undertale", title: "Undertale", genre: "RPG", year: 2015, platforms: ["PC", "Switch", "PS4"] },
  { id: "rocket-league", title: "Rocket League", genre: "Sports", year: 2015, platforms: ["PC", "Switch", "PS4", "Xbox"] },
];

export const getGame = (id: string) => GAMES.find((g) => g.id === id);
