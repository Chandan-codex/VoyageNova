import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { generateTripPlan } from "../services/geminiService";
import { createTrip } from "../services/tripService";

const BUDGET_OPTIONS = [
  { value: "budget", label: "Budget Friendly" },
  { value: "moderate", label: "Moderate" },
  { value: "luxury", label: "Luxury" },
];

const STYLE_OPTIONS = [
  { value: "solo", label: "Solo Traveler" },
  { value: "couple", label: "Couple" },
  { value: "family", label: "Family" },
  { value: "group", label: "Group/Friends" },
];

const INTEREST_OPTIONS = [
  "Food & Dining",
  "Museums & Culture",
  "Outdoors & Nature",
  "Beaches & Waterfronts",
  "Nightlife",
  "Shopping",
  "Hidden Gems",
];

function TripForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    destination: "",
    days: 2,
    budget: "moderate",
    style: "couple",
    interests: [],
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "days" ? Number(value) || "" : value,
    }));
  };

  const toggleInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const itinerary = await generateTripPlan({
        destination: form.destination,
        days: form.days,
        budget: form.budget,
        style: form.style,
        interests: form.interests,
      });

      const tripId = await createTrip({
        userId: user.uid,
        destination: form.destination,
        days: form.days,
        budget: form.budget,
        style: form.style,
        interests: form.interests,
        itinerary,
      });

      showToast({
        title: "Trip created",
        description: "Your AI itinerary is ready.",
      });
      navigate(`/trip/${tripId}`);
    } catch (err) {
      setError(err.message || "Failed to generate trip. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 space-y-1">
          <label className="block text-xs font-medium text-muted-foreground">
            Destination
          </label>
          <input
            name="destination"
            type="text"
            placeholder="Search for a city..."
            required
            value={form.destination}
            onChange={handleChange}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-medium text-muted-foreground">
            How many days? (max 5)
          </label>
          <input
            name="days"
            type="number"
            min={1}
            max={5}
            required
            value={form.days}
            onChange={handleChange}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-medium text-muted-foreground">
            Budget
          </label>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1 sm:col-span-2">
          <label className="block text-xs font-medium text-muted-foreground">
            Who are you traveling with?
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {STYLE_OPTIONS.map((opt) => {
              const active = form.style === opt.value;
              return (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, style: opt.value }))
                  }
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10"
                      : "border-border bg-background text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-medium text-muted-foreground">
          Interests
        </label>
        <p className="text-xs text-muted-foreground">
          Pick a few so VoyageNova can customize your itinerary.
        </p>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((interest) => {
            const active = form.interests.includes(interest);
            return (
              <button
                type="button"
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  active
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10"
                    : "border-border bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
            <span>Generating your trip...</span>
          </>
        ) : (
          <span>Generate Plan</span>
        )}
      </button>
    </form>
  );
}

export default TripForm;

