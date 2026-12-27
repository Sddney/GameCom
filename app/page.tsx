import Link from "next/link";

// Page 1 of the design: logo over a slanted violet banner + "Get Started" arrow
export default function LandingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="relative w-full max-w-5xl py-16">
        {/* Slanted banner that fades from violet to black */}
        <div
          aria-hidden
          className="absolute left-0 top-[18%] h-[46%] w-[70%] bg-gradient-to-r from-violet via-violet/60 to-transparent"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 5% 100%)" }}
        />

        <h1 className="logo-text relative font-pixel text-[clamp(3.5rem,13vw,9.5rem)] font-bold uppercase leading-[0.95] tracking-[0.08em]">
          <span className="block">Game</span>
          <span className="block pl-[0.55em]">Com</span>
        </h1>

        <Link
          href="/search"
          className="group relative ml-[18%] mt-12 block w-[min(32rem,75%)] transition-transform hover:translate-x-2 focus-visible:translate-x-2 focus-visible:outline-none"
        >
          {/* outer layer = violet outline, inner layer = crimson fill */}
          <span className="arrow-shape block bg-violet p-[2px]">
            <span className="arrow-shape flex h-16 items-center justify-end bg-crimson-button pr-[14%] transition-colors group-hover:bg-crimson sm:h-20">
              <span className="text-xl font-medium italic text-black sm:text-2xl">
                Get Started
              </span>
            </span>
          </span>
        </Link>
      </div>
    </main>
  );
}
