export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[70vh] flex flex-col items-center justify-center gap-4 animate-loader-in"
    >
      <div
        className="w-10 h-10 rounded-full border-4 animate-spin"
        style={{ borderColor: "#ffe4e6", borderTopColor: "#ff0055" }}
      />
      <span className="text-[10px] font-black tracking-[0.15em] uppercase text-muted-foreground">
        Loading
      </span>
    </div>
  );
}
