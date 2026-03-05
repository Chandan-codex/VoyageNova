import TripForm from "../components/TripForm";

function CreateTrip() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4">
      <div className="w-full rounded-2xl bg-background p-8 shadow-sm">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          Where&apos;s your next adventure?
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Select your destination, dates, budget, and style. VoyageNova will
          generate a tailored itinerary using AI.
        </p>
        <TripForm />
      </div>
    </main>
  );
}

export default CreateTrip;
