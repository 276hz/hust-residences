export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory" role="status" aria-label="Đang tải">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-gold" />
        <p className="text-sm font-medium uppercase tracking-eyebrow text-charcoal-soft">Đang tải...</p>
      </div>
    </div>
  );
}
