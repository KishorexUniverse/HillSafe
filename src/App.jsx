import './App.css'

const setupItems = [
  {
    label: 'React + Vite',
    status: 'Configured',
    description: 'A fast JavaScript application foundation is ready.',
  },
  {
    label: 'Tailwind CSS',
    status: 'Configured',
    description: 'Utility-first styling is connected through Vite.',
  },
  {
    label: 'Phase 1',
    status: 'Complete',
    description: 'The project foundation is ready for future phases.',
  },
]

function App() {
  const projectName = import.meta.env.VITE_APP_NAME || 'HillSafe'

  return (
    <main className="setup-screen flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <section className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Project foundation
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {projectName}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            AI-based hill road condition monitoring and landslide risk assessment system.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {setupItems.map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold text-slate-900">{item.label}</h2>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-500">
          Phase 1 setup verification — this temporary screen will be replaced in a later phase.
        </p>
      </section>
    </main>
  )
}

export default App
