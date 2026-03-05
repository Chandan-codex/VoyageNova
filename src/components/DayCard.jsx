function DayCard({ day }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <div className="border-b border-border bg-muted/50 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
          Day {day.day}
        </p>
        <p className="text-sm font-medium text-foreground">{day.theme}</p>
      </div>
      <div className="divide-y divide-border">
        {day.activities?.map((activity, idx) => (
          <div
            key={`${activity.time}-${idx}`}
            className="grid gap-3 px-4 py-3 text-sm md:grid-cols-[120px,minmax(0,1fr)]"
          >
            <div className="text-xs font-medium text-muted-foreground">
              {activity.time}
            </div>
            <div>
              <p className="font-medium">{activity.activity}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {activity.description}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                {activity.location && (
                  <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5">
                    {activity.location}
                  </span>
                )}
                {activity.estimatedCost && (
                  <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5">
                    {activity.estimatedCost}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DayCard;

