const cases = [
  {
    business: "Real Estate Consultant",
    before: "Irregular inquiries, high cost per lead, weak WhatsApp response.",
    after: "31 booked site visits in 30 days with clearer tracking and follow-up.",
  },
  {
    business: "Education Institute",
    before: "Boosted posts brought comments but very few serious admissions leads.",
    after: "214 leads generated with segmented offers and weekly creative testing.",
  },
  {
    business: "Wellness Clinic",
    before: "Price shoppers disappeared after the first message.",
    after: "Better qualifying questions and scripts improved consultation bookings.",
  },
];

export default function CaseStudies() {
  return (
    <section className="bg-[linear-gradient(135deg,#ffffff_0%,#fff1f7_52%,#ffffff_100%)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            Case studies
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Before and after: the system makes the difference.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {cases.map((item) => (
            <article key={item.business} className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black text-slate-950">{item.business}</h3>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-rose-50 p-4">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-rose-600">Before</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.before}</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-emerald-700">After</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.after}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
