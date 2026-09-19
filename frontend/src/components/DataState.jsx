export default function DataState({ loading, error, empty, children }) {
  if (loading) {
    return (
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-slate-100 p-6">
            <div className="h-52 rounded-2xl bg-slate-200" />
            <div className="mt-4 h-6 w-2/3 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
            <div className="mt-4 h-16 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        {error}
      </div>
    )
  }

  if (empty) {
    return (
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        No data available at the moment.
      </div>
    )
  }

  return children
}
