function App() {
  return (
    <main className="min-h-screen bg-jarvis-bg p-8">
      <div className="mx-auto max-w-5xl space-y-8">

        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm tracking-[0.3em] text-jarvis-primary">
              PERSONAL AI SYSTEM
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-wider">
              J.A.R.V.I.S
            </h1>
          </div>

          <div className="badge badge-success badge-outline">
            SYSTEM ONLINE
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {[
            { label: "CURRENT LEVEL", value: "01" },
            { label: "TOTAL EXPERIENCE", value: "000 XP" },
            { label: "DAILY STREAK", value: "00 DAYS" }
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-700
                bg-jarvis-surface p-6"
            >
              <p className="text-xs tracking-widest text-slate-400">
                {item.label}
              </p>

              <h2 className="mt-3 text-3xl font-semibold
                text-jarvis-primary">
                {item.value}
              </h2>
            </div>
          ))}

        </section>

        <section className="rounded-xl border border-slate-700
          bg-jarvis-surface p-6">

          <h2 className="text-xl font-semibold">
            System Initialization
          </h2>

          <p className="mt-3 text-slate-400">
            JARVIS frontend foundation is being established.
          </p>

          <button className="btn btn-primary mt-6">
            Initialize System
          </button>

        </section>

      </div>
    </main>
  )
}

export default App