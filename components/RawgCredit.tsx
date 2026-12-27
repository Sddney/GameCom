// Credit required by RAWG's terms of use (https://rawg.io/apidocs):
// every page that shows RAWG data needs an active link to RAWG.
// Add <RawgCredit /> to any new page that displays games from the API.
export function RawgCredit() {
  return (
    <p className="mt-10 text-base text-white/60">
      Game data provided by{" "}
      <a
        href="https://rawg.io"
        target="_blank"
        rel="noopener"
        className="text-white underline decoration-violet decoration-2 underline-offset-4"
      >
        RAWG
      </a>
    </p>
  );
}
