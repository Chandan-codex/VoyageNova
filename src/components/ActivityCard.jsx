function ActivityCard({ activity }) {
  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3 text-sm">
      <p className="text-xs font-medium text-muted-foreground">
        {activity.time}
      </p>
      <p className="mt-1 font-medium text-foreground">{activity.activity}</p>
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
  );
}

export default ActivityCard;

