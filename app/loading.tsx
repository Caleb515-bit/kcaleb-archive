export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60 animate-pulse">
        Retrieving Record…
      </span>
    </div>
  );
}
