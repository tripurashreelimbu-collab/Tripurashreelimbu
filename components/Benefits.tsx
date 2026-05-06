const outcomes = [
  "Daily inquiries",
  "Serious buyers messaging",
  "Clear tracking (leads, cost, results)",
  "Confidence in scaling",
];

export default function Benefits() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff_0%,#fff5fa_100%)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/5 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
                Outcomes
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
                Move from hoping ads work to knowing what is happening.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {outcomes.map((outcome) => (
                <div key={outcome} className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-base font-black text-slate-950">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
