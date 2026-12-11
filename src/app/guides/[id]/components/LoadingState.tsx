export default function LoadingState() {
  return (
    <div>
      <div className="bg-night pb-12 pt-28">
        <div className="mx-auto max-w-7xl animate-pulse space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-3 w-32 rounded bg-white/10" />
          <div className="h-9 w-2/3 rounded bg-white/10" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl animate-pulse px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-72 rounded-2xl border border-line bg-white/70" />
      </div>
    </div>
  );
}
