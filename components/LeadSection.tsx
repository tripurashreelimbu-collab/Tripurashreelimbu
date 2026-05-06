import LeadForm from "@/components/LeadForm";

export default function LeadSection() {
  return (
    <section
      id="lead-audit"
      className="bg-[linear-gradient(180deg,#fff5fa_0%,#ffffff_100%)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal grid gap-8 rounded-3xl border border-pink-200 bg-[linear-gradient(135deg,#fff7fb_0%,#ffffff_52%,#ecfdf5_100%)] p-6 shadow-xl shadow-slate-950/5 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-pink-600">
              Free lead audit
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
              Tell us about your ads. We&apos;ll receive it by email.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Share your business details, current ad problem, and monthly budget. Your request
              will go directly to Tripurashree Agency&apos;s Gmail so we can contact you for the call.
            </p>
          </div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
