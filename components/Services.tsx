const services = [
  "Meta Ads Strategy",
  "Offer Positioning",
  "Creative Direction",
  "Funnel Setup",
  "Follow-Up System",
  "Weekly Optimization",
  "Reporting",
];

export default function Services() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            What you get
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Everything needed to turn attention into qualified conversations.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service} className="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="mb-5 block h-2 w-12 rounded-full bg-emerald-400" />
              <h3 className="text-lg font-black text-slate-950">{service}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Practical, conversion-led execution built around measurable lead quality.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
