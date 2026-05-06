export default function CTA() {
  return (
    <section
      id="book-call"
      className="bg-[linear-gradient(180deg,#fff5fa_0%,#ffffff_100%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal rounded-[2rem] bg-slate-950 p-8 text-center text-white shadow-2xl shadow-slate-950/20 sm:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Next step
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-normal sm:text-5xl">
            Get better leads and predictable growth - starting today.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20book%20a%20strategy%20call%20for%20Meta%20Ads."
              className="inline-flex items-center justify-center rounded-full bg-[#008f8b] px-6 py-4 text-sm font-black text-white shadow-lg shadow-teal-900/25 transition hover:-translate-y-1 hover:bg-[#007a77] focus:outline-none focus:ring-4 focus:ring-teal-200"
            >
              Get Customers Now
            </a>
            <a
              href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20discuss%20Meta%20Ads%20lead%20generation."
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
