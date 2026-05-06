const painPoints = [
  "You tried ads, boosted posts, spent money",
  "Got likes but no real business",
  "People ask price and disappear",
  "Some weeks inquiries, some weeks nothing",
  "\"Ads are working for others... why not for me?\"",
];

const rootProblems = [
  "No clear offer",
  "Weak creatives",
  "Wrong targeting",
  "No follow-up",
  "No tracking",
];

export default function Problem() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-600">
            The frustration
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Ads should create business, not confusion.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {painPoints.map((point) => (
            <div key={point} className="reveal rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="mb-4 block h-2 w-10 rounded-full bg-rose-300" />
              <p className="text-sm font-semibold leading-6 text-slate-700">{point}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 rounded-3xl bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/15 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <h2 className="text-2xl font-black sm:text-3xl">
                It&apos;s not just your ads. Your entire system is broken.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Random campaigns cannot fix weak positioning, slow follow-up, or missing tracking.
                The system has to work before the spend can scale.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-5">
              {rootProblems.map((problem) => (
                <div key={problem} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-bold text-white">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
