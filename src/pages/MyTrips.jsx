function MyTrips() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4">
      <div className="w-full rounded-2xl bg-background p-8 shadow-sm">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          My Trips
        </h1>
        <p className="mb6 text-sm text-muted-foreground">
          Your saved itineraries will appear here once we hook up Firestore.
        </p>
        <div className="mt-4 rounded-lg border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
          No trips yet. Create your first trip to see it here.
        </div>
      </div>
    </main>
  );
}

export default MyTrips;
