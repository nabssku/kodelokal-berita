export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6" aria-busy="true">
      <p className="sr-only">Memuat hasil pencarian</p>
      <div className="h-3 w-16 bg-line" />
      <div className="mt-3 h-8 w-72 bg-line" />
      <div className="mt-6 h-12 w-full max-w-xl border border-line bg-elevated" />
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[3/2] w-full border border-line bg-elevated" />
            <div className="mt-3 h-2.5 w-16 bg-line" />
            <div className="mt-2 h-4 w-full bg-line" />
            <div className="mt-1.5 h-4 w-4/5 bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}
