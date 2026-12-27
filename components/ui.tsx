import type { Game } from "@/lib/games";

// Small pixel-font section label ("SEARCH FOR TITLES...", "YOUR LIST")
export function PixelLabel({ children, as: Tag = "h1" }: { children: React.ReactNode; as?: "h1" | "h2" | "label" | "p" }) {
  return (
    <Tag className="mb-4 block font-pixel text-sm uppercase tracking-[0.15em] text-white sm:text-base">
      {children}
    </Tag>
  );
}

// Rounded crimson row used on the "Your list" page
export function GameCard({ game, action }: { game: Game; action?: React.ReactNode }) {
  return (
    <li className="flex min-h-24 items-center justify-between gap-4 rounded-3xl bg-crimson-deep px-6 py-5 sm:min-h-28 sm:px-8">
      <div className="min-w-0">
        <p className="truncate text-2xl font-semibold text-white">{game.title}</p>
        <p className="mt-1 text-base text-white/60">
          {game.genre} · {game.year} · {game.platforms.join(", ")}
        </p>
      </div>
      {action}
    </li>
  );
}

export function CardButton({ onClick, children, label }: { onClick: () => void; children: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="shrink-0 rounded-full border-2 border-violet px-5 py-2 text-base font-medium tracking-wide text-white transition-colors hover:bg-violet focus-visible:bg-violet focus-visible:outline-none"
    >
      {children}
    </button>
  );
}
