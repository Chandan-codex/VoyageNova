import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-400 p-[1px] shadow-xl">
      <div className="relative h-full w-full rounded-[22px] bg-background/80 px-6 py-10 text-center backdrop-blur sm:px-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
            AI-Powered Travel Agent v2.0
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-[2.5rem]">
            Design your dream getaway in seconds
          </h1>
          <p className="mb-8 text-sm text-muted-foreground sm:text-base">
            Tell VoyageNova where you&apos;re headed and let our AI craft a
            personalized, budget-aware itinerary with routes, activities, and
            local gems.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/create-trip"
              className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700"
            >
              Start Planning
            </Link>
            <Link
              to="/my-trips"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background/60 px-6 py-2.5 text-sm font-medium text-foreground/80 hover:bg-background"
            >
              View My Trips
            </Link>
          </div>
          <div className="mt-8 grid gap-4 text-left text-xs text-muted-foreground sm:grid-cols-3">
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="mb-1 text-xs font-semibold text-foreground">
                Smart routes
              </p>
              <p>Minimize backtracking with walkable day plans.</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="mb-1 text-xs font-semibold text-foreground">
                Budget control
              </p>
              <p>See estimated costs that match your wallet.</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="mb-1 text-xs font-semibold text-foreground">
                Personalized
              </p>
              <p>Tuned to your travel style and interests.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

