"use client";

import { FormEvent, useState } from "react";

export default function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("_subject", "New Meta Ads lead audit request");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/ajax/tripurashreelimbu@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("FormSubmit failed");
      }
    } catch {
      setStatus("error");
      return;
    }

    form.reset();
    setStatus("success");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-800">Name</span>
          <input
            name="name"
            required
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-800">Email</span>
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="you@example.com"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-800">Business type</span>
          <input
            name="business"
            required
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="Clinic, real estate, education..."
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-sm font-bold text-slate-800">Monthly ad budget</span>
        <select
          name="budget"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100"
        >
          <option value="">Select budget</option>
          <option>Below Rs. 25,000</option>
          <option>Rs. 25,000 - Rs. 75,000</option>
          <option>Rs. 75,000 - Rs. 150,000</option>
          <option>Above Rs. 150,000</option>
        </select>
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-bold text-slate-800">What is your biggest ad problem?</span>
        <textarea
          name="problem"
          required
          rows={4}
          className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100"
          placeholder="Example: leads are not genuine, cost is too high, people ask price and disappear..."
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 w-full rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white shadow-lg shadow-slate-950/10 transition hover:-translate-y-1 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-200 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? "Sending..." : "Send Lead Request"}
      </button>
      {status === "success" ? (
        <p className="mt-3 text-center text-sm font-semibold text-emerald-700">
          Thank you. Your request has been sent to our email. We&apos;ll contact you soon.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-3 text-center text-sm font-semibold text-rose-600">
          Something went wrong. Please try again or contact us directly.
        </p>
      ) : null}
    </form>
  );
}
