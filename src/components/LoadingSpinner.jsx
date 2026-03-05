function LoadingSpinner({ label }) {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      {label && <span>{label}</span>}
    </div>
  );
}

export default LoadingSpinner;

