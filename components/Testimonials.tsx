const testimonials = [
  ["We stopped guessing. The reporting finally showed which ads brought genuine conversations.", "Rohit S.", "Local service owner"],
  ["The WhatsApp scripts alone improved our response quality. Leads were easier to handle.", "Anisha P.", "Education business"],
  ["Before this, we were boosting random posts. Now we have a proper lead flow and weekly improvements.", "Milan K.", "Real estate consultant"],
  ["The process felt transparent. We knew the cost, quality, and next test every week.", "Priya M.", "Clinic founder"],
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Clear, practical support business owners can understand.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {testimonials.map(([quote, name, role]) => (
            <figure key={name} className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <blockquote className="text-base font-semibold leading-8 text-slate-800">
                &quot;{quote}&quot;
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-black text-slate-950">{name}</p>
                <p className="text-sm text-slate-500">{role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
