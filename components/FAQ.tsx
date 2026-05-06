const faqs = [
  ["How fast can we start?", "Most businesses can launch the first testing system within 7 days after strategy and asset collection."],
  ["Do you only run Meta Ads?", "Meta Ads are the core channel, but the work includes offer positioning, lead capture, follow-up, and reporting."],
  ["What budget do I need?", "A practical test budget depends on your location, industry, and ticket size. The call will map a sensible range."],
  ["Will you create ad creatives?", "Yes. Creative direction and testing angles are included so the campaigns are not dependent on random posts."],
  ["How do you report results?", "You get clear weekly reporting on leads, cost per lead, lead quality, tests, and next actions."],
  ["Can you work with my existing team?", "Yes. The system can support your sales team, designer, or internal marketer with clear structure."],
  ["Do I need a website?", "Not always. Some offers can start with lead forms or WhatsApp flows, while others need a landing page."],
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Questions business owners ask before fixing ads.
          </h2>
        </div>
        <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-sm">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-black text-slate-950">
                {question}
                <span className="text-xl text-emerald-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
