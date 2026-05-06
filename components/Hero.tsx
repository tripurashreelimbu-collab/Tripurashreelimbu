const stats = [
  ["200+", "qualified leads generated"],
  ["3X", "reported ROI uplift"],
  ["7 days", "to launch the first system"],
];

export default function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-[linear-gradient(180deg,#eef7f7_0%,#ffffff_46%,#fffbd7_100%)]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="reveal">
          <p className="mb-5 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
            Meta Ads lead generation for serious buyers
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
            Stop Wasting Money on Ads
          </h1>
          <p className="mt-6 max-w-2xl text-xl font-semibold leading-8 text-slate-800">
            Finally Get a Predictable Flow of Qualified Leads (Not Just Likes & Timepass Inquiries)
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            We help business owners turn Facebook & Instagram into a consistent source of serious buyers - using a complete lead generation system, not random ads.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#book-call"
              className="inline-flex items-center justify-center rounded-full bg-[#008f8b] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-teal-900/15 transition hover:-translate-y-1 hover:bg-[#007a77] focus:outline-none focus:ring-4 focus:ring-teal-100"
            >
              Get Customers Now
            </a>
            <a
              href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20discuss%20Meta%20Ads%20lead%20generation."
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-950 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:text-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-100"
            >
              WhatsApp
            </a>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <dt className="text-2xl font-black text-slate-950">{value}</dt>
                <dd className="mt-1 text-xs font-medium leading-5 text-slate-600">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal relative">
          <div className="absolute -left-4 top-10 hidden rounded-2xl border border-white/80 bg-white/70 px-4 py-3 shadow-xl shadow-slate-950/10 backdrop-blur-xl sm:block">
            <p className="text-xs font-bold text-slate-500">Lead Quality</p>
            <p className="mt-1 text-xl font-black text-emerald-600">67%</p>
          </div>
          <div className="absolute -right-3 bottom-16 hidden rounded-2xl border border-white/80 bg-white/70 px-4 py-3 shadow-xl shadow-slate-950/10 backdrop-blur-xl sm:block">
            <p className="text-xs font-bold text-slate-500">CPL Drop</p>
            <p className="mt-1 text-xl font-black text-emerald-600">22%</p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white/60 p-3 shadow-2xl shadow-slate-950/12 backdrop-blur-2xl">
            <div className="rounded-[1.6rem] border border-white bg-white/85 p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-bold text-slate-950">Marketing Analytics</p>
                  <p className="text-xs text-slate-500">Facebook + Instagram</p>
                </div>
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-lg shadow-emerald-500/25">
                  Live data
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ["Leads", "214", "+38%"],
                  ["Cost / Lead", "Rs. 146", "-22%"],
                  ["Qualified", "67%", "+19%"],
                  ["Bookings", "31", "+12"],
                ].map(([label, value, change]) => (
                  <div key={label} className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
                    <p className="mt-1 text-xs font-bold text-emerald-600">{change}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-950">Lead Trend</p>
                    <p className="text-xs font-bold text-emerald-600">+38%</p>
                  </div>
                  <div className="flex h-32 items-end gap-2" aria-label="Lead trend bar chart">
                    {[42, 56, 48, 72, 64, 86, 96].map((height, index) => (
                      <div key={index} className="flex flex-1 items-end">
                        <div
                          className="w-full rounded-t-xl bg-emerald-500 shadow-sm shadow-emerald-500/20"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white/80 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-950">Conversion Rate</p>
                    <p className="text-xs font-bold text-emerald-600">Optimizing</p>
                  </div>
                  <div className="relative h-32 overflow-hidden rounded-xl bg-slate-50">
                    <svg
                      viewBox="0 0 260 130"
                      className="h-full w-full"
                      role="img"
                      aria-label="Conversion rate line chart"
                    >
                      <path
                        d="M0 98 C35 90 40 78 72 82 C101 86 109 51 136 57 C166 64 170 38 197 42 C225 46 230 25 260 30"
                        fill="none"
                        stroke="#10b981"
                        strokeLinecap="round"
                        strokeWidth="6"
                      />
                      <path
                        d="M0 98 C35 90 40 78 72 82 C101 86 109 51 136 57 C166 64 170 38 197 42 C225 46 230 25 260 30 L260 130 L0 130 Z"
                        fill="url(#heroChartFill)"
                      />
                      <defs>
                        <linearGradient id="heroChartFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 bg-white/70 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-950">Campaign Quality</p>
                  <p className="text-xs font-bold text-emerald-600">Healthy</p>
                </div>
                <div className="space-y-3">
                  {["Offer match", "Creative testing", "Follow-up speed"].map((label, index) => (
                    <div key={label}>
                      <div className="mb-1 flex justify-between text-xs font-semibold text-slate-600">
                        <span>{label}</span>
                        <span>{[92, 78, 86][index]}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-emerald-500"
                          style={{ width: `${[92, 78, 86][index]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
