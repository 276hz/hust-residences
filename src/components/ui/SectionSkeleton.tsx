export function SectionSkeleton() {
  return (
    <div className="py-section-y" aria-hidden="true">
      <div className="container-luxe animate-pulse">
        <div className="h-4 w-32 rounded bg-line" />
        <div className="mt-4 h-10 w-2/3 rounded bg-line" />
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-56 rounded-lg bg-line" />
          ))}
        </div>
      </div>
    </div>
  );
}
