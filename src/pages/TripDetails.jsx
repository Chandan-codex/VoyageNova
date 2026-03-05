import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTripById } from "../services/tripService";
import LoadingSpinner from "../components/LoadingSpinner";
import DayCard from "../components/DayCard";

function TripDetails() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getTripById(tripId);
        if (!cancelled) {
          if (!data) {
            setError("Trip not found.");
          } else {
            setTrip(data);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load trip.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (tripId) {
      load();
    }

    return () => {
      cancelled = true;
    };
  }, [tripId]);

  const itinerary = trip?.itinerary || {
    tripOverview: "",
    dailyPlan: [],
    estimatedTotalBudget: "",
    travelTips: [],
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-start justify-center px-4 py-8">
      <div className="w-full space-y-6 rounded-2xl bg-background p-6 shadow-sm md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-500">
              AI itinerary
            </p>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {trip?.destination || "Trip Details"}
            </h1>
            {trip && (
              <p className="mt-1 text-xs text-muted-foreground">
                {trip.days || 0} days •{" "}
                {trip.budget?.[0]?.toUpperCase() + trip.budget?.slice(1)} •{" "}
                {trip.style}
              </p>
            )}
          </div>
          <Link
            to="/my-trips"
            className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
          >
            Back to My Trips
          </Link>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner label="Loading your itinerary..." />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </div>
        )}

        {!loading && !error && trip && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
            <section className="space-y-4">
              <div className="rounded-lg bg-muted/60 p-4 text-sm text-muted-foreground">
                {itinerary.tripOverview || "Overview coming soon."}
              </div>

              <div className="space-y-4">
                <h2 className="text-sm font-semibold tracking-tight">
                  Your Daily Plan
                </h2>
                <div className="space-y-4">
                  {itinerary.dailyPlan?.map((day) => (
                    <DayCard key={day.day} day={day} />
                  ))}
                </div>
              </div>
            </section>

            <aside className="space-y-4">
              <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm">
                <h3 className="text-sm font-semibold tracking-tight">
                  Trip Overview
                </h3>
                <dl className="mt-3 space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between gap-2">
                    <dt>Destination</dt>
                    <dd className="font-medium text-foreground">
                      {trip.destination}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Days</dt>
                    <dd className="font-medium text-foreground">
                      {trip.days}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Budget</dt>
                    <dd className="font-medium text-foreground">
                      {trip.budget}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Style</dt>
                    <dd className="font-medium text-foreground">
                      {trip.style}
                    </dd>
                  </div>
                  {itinerary.estimatedTotalBudget && (
                    <div className="flex justify-between gap-2">
                      <dt>Estimated total</dt>
                      <dd className="font-medium text-foreground">
                        {itinerary.estimatedTotalBudget}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {Array.isArray(itinerary.travelTips) &&
                itinerary.travelTips.length > 0 && (
                  <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm">
                    <h3 className="text-sm font-semibold tracking-tight">
                      Travel Tips
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                      {itinerary.travelTips.map((tip, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default TripDetails;
