const metrics = [
  ["3X ROI", "tracked from campaign improvements"],
  ["200+ leads generated", "for service and local businesses"],
  ["42% lower CPL", "after offer and creative testing"],
];

export default function Proof() {
  return (
    <section id="results" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            Social proof
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Realistic proof points clients care about.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {metrics.map(([value, label]) => (
            <div key={value} className="reveal rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm">
              <p className="text-3xl font-black text-slate-950">{value}</p>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
