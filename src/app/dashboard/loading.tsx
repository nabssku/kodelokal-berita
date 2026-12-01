export default function Loading() {
  return (
    <div aria-busy="true">
      <p className="sr-only">Memuat panel artikel</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-20 border border-line bg-surface" />
        ))}
      </div>
      <div className="mt-6 h-64 border border-line bg-surface" />
    </div>
  );
}
