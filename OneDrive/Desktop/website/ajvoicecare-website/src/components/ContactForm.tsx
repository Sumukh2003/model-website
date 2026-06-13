"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};
type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const set =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {/* Name + Email row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-semibold text-gray-700 uppercase tracking-[0.07em]">
            Name <span className="text-[#00C9A7]">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="John Smith"
            value={form.name}
            onChange={set("name")}
            className="w-full bg-white border border-gray-400 rounded-xl px-4 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-semibold text-gray-700 uppercase tracking-[0.07em]">
            Email <span className="text-[#00C9A7]">*</span>
          </label>
          <input
            required
            type="email"
            placeholder="john@company.com"
            value={form.email}
            onChange={set("email")}
            className="w-full bg-white border border-gray-400 rounded-xl px-4 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
          />
        </div>
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[12px] font-semibold text-gray-700 uppercase tracking-[0.07em]">
          Phone
        </label>
        <input
          type="tel"
          placeholder="+91 9876543210"
          value={form.phone}
          onChange={set("phone")}
          className="w-full bg-white border border-gray-400 rounded-xl px-4 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[12px] font-semibold text-gray-700 uppercase tracking-[0.07em]">
          Message <span className="text-[#00C9A7]">*</span>
        </label>
        <textarea
          required
          rows={5}
          placeholder="Tell us about your business needs..."
          value={form.message}
          onChange={set("message")}
          className="w-full bg-white border border-gray-400 rounded-xl px-4 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all resize-none"
        />
      </div>

      {/* Success / Error feedback */}
      {status === "success" && (
        <div className="flex items-center gap-2.5 bg-[#00C9A7]/10 border border-[#00C9A7]/30 rounded-xl px-4 py-3">
          <span className="w-2 h-2 rounded-full bg-[#00C9A7] shrink-0" />
          <p className="text-[13px] text-[#00C9A7] font-medium">
            Message sent! We'll be in touch shortly.
          </p>
        </div>
      )}
      {status === "error" && (
        <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
          <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
          <p className="text-[13px] text-red-400 font-medium">
            Something went wrong. Please try again.
          </p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#00C9A7] text-[#0D1B2A] font-semibold text-[15px] py-3.5 rounded-xl hover:bg-[#00b898] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          <>
            <svg
              className="w-4 h-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
