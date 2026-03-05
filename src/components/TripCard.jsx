import { Link } from "react-router-dom";

function TripCard({ trip }) {
  const itinerary = trip.itinerary || {};
  const overview = itinerary.tripOverview || "";

  return (
    <Link
      to={`/trip/${trip.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background/80 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-500/60 hover:shadow-md"
    >
      <div className="aspect-[4/3] w-full bg-gradient-to-br from-indigo-500/40 via-purple-500/30 to-sky-400/40" />
      <div className="flex flex-1 flex-col px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">
            {trip.destination}
          </h3>
          <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-600">
            {trip.days} days
          </span>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {trip.budget?.[0]?.toUpperCase() + trip.budget?.slice(1)} •{" "}
          {trip.style}
        </p>
        <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">
          {overview ||
            "AI-crafted itinerary with smart routes, activities, and local gems."}
        </p>
      </div>
    </Link>
  );
}

export default TripCard;

