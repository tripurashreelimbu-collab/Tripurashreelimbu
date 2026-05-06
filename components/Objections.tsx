const objections = [
  ["Tried ads before", "We audit the offer, creative, funnel, follow-up, and tracking before spending more."],
  ["Will leads be genuine?", "Campaigns are built around qualification signals, not vanity likes or cheap forms."],
  ["Can you guarantee sales?", "Sales depend on your offer and close process, but we create better lead flow and clearer data."],
  ["My business is different", "The strategy is adapted to your market, buyer intent, ticket size, and sales cycle."],
  ["What if I waste money?", "We start with controlled testing, weekly optimization, and transparent reporting."],
];

export default function Objections() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff_0%,#fff5fa_55%,#ffffff_100%)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            Objection handling
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Straight answers before you book a call.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {objections.map(([title, answer]) => (
            <article key={title} className="reveal rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-base font-black text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
          <h2 className="text-2xl font-black text-slate-950">Risk reversal</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["No long-term contracts", "Transparent process", "Clear reporting"].map((item) => (
              <p key={item} className="rounded-2xl bg-white p-4 text-sm font-black text-slate-800 shadow-sm">
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="reveal mt-6 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
          <h2 className="text-2xl font-black">Why now?</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Competitors are growing", "Ad costs rising", "Lost time = lost revenue"].map((item) => (
              <p key={item} className="rounded-2xl bg-white/8 p-4 text-sm font-bold ring-1 ring-white/10">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
