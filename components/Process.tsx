const steps = [
  "Offer Fix & Strategy",
  "Ad Creatives",
  "Smart Targeting",
  "Lead Capture System",
  "Follow-Up Structure",
  "Tracking & Optimization",
];

export default function Process() {
  return (
    <section id="process" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            A simple 6-step flow from offer to booked conversations.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, index) => (
            <article key={step} className="reveal relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-base font-black leading-6 text-slate-950">{step}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
