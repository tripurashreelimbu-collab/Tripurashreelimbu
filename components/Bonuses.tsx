const bonuses = ["Lead Quality Framework", "WhatsApp Conversion Scripts", "Competitor Insights"];

export default function Bonuses() {
  return (
    <section className="bg-[linear-gradient(180deg,#fff5fa_0%,#ffffff_100%)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal rounded-3xl bg-emerald-600 p-6 text-white shadow-xl shadow-emerald-900/20 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-100">
                Bonuses
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-4xl">
                Added tools to improve lead quality and conversion speed.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {bonuses.map((bonus) => (
                <div key={bonus} className="rounded-2xl bg-white/12 p-5 ring-1 ring-white/20">
                  <h3 className="text-base font-black">{bonus}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
