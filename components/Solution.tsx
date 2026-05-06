const benefits = ["Consistent leads", "Better quality inquiries", "Predictable growth"];

export default function Solution() {
  return (
    <section
      id="solution"
      className="bg-[linear-gradient(135deg,#ffffff_0%,#fff1f7_46%,#ffffff_100%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="reveal">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#008f8b]">
              The fix
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
              We don&apos;t run ads. We build a complete customer acquisition system.
            </h2>
          </div>
          <p className="reveal rounded-3xl bg-[#008f8b] p-6 text-base font-semibold leading-8 text-white shadow-xl shadow-teal-900/15">
            Every campaign is connected to the offer, creative, landing flow, WhatsApp response,
            and tracking. That is how ads become a reliable growth channel.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="reveal rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-lg font-black text-emerald-700">
                ✓
              </span>
              <h3 className="text-lg font-black text-slate-950">{benefit}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Built through better strategy, stronger messaging, and disciplined optimization.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
