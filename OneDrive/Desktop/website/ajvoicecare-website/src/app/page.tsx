"use client";

import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import Link from "next/link";

const industries = [
  {
    name: "Healthcare",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="2" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    ),
  },
  {
    name: "Financial Services",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "E-Commerce",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    name: "Real Estate",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    name: "Telecommunications",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    name: "Education",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

const whyItems = [
  {
    num: "01",
    title: "Cost Effective",
    desc: "Cut operational overhead by up to 60% without compromising on quality or reliability.",
  },
  {
    num: "02",
    title: "Skilled Team",
    desc: "Rigorously vetted professionals with domain expertise in your industry's processes.",
  },
  {
    num: "03",
    title: "Scalable Fast",
    desc: "Ramp up or down in days — our flexible model adapts to your business rhythm.",
  },
  {
    num: "04",
    title: "Reliable Support",
    desc: "Dedicated account managers and SLA-backed delivery you can count on.",
  },
];

const processSteps = [
  {
    step: "1",
    title: "Consultation",
    desc: "We learn your processes, pain points, and goals in a focused discovery call.",
  },
  {
    step: "2",
    title: "Planning",
    desc: "A tailored engagement plan — scope, SLAs, team size, and timelines.",
  },
  {
    step: "3",
    title: "Implementation",
    desc: "Your dedicated team onboards and integrates with your tools within days.",
  },
  {
    step: "4",
    title: "Delivery",
    desc: "Consistent, measurable output with ongoing reporting and improvement.",
  },
];

export default function Home() {
  return (
    <main className="font-sans">
      {/* ── HERO (dark) ── */}
      <Hero />

      {/* ── SERVICES (white) ── */}
      <section className="bg-white py-24 px-[5vw]">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#00A88C] mb-4">
            What We Do
          </p>
          <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-[#0D1B2A] leading-[1.08] mb-4">
                Services Built for
                <br />
                Modern Business
              </h2>
              <p className="text-slate-500 text-lg max-w-md leading-relaxed">
                End-to-end outsourcing solutions tailored to your scale,
                industry, and growth ambitions.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE (dark navy) ── */}
      <section className="bg-[#0D1B2A] py-24 px-[5vw]">
        <div className="grid md:grid-cols-2 gap-20 items-start max-w-6xl mx-auto">
          {/* Left copy */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#00C9A7] mb-4">
              Why AJvoicecare
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5">
              The Difference
              <br />
              You'll Actually Feel
            </h2>
            <p className="text-[#8DA3B5] text-lg leading-relaxed mb-8 max-w-sm">
              We're not just a vendor. We become an extension of your team —
              committed to outcomes, not just effort.
            </p>
            <Link
              href="/about"
              className="inline-block bg-[#00C9A7] text-[#0D1B2A] font-semibold text-sm px-7 py-3 rounded-[9px] hover:bg-[#00b898] transition-colors"
            >
              Learn About Us
            </Link>
          </div>

          {/* Right grid */}
          <div className="grid grid-cols-2 border border-white/10 rounded-2xl overflow-hidden">
            {whyItems.map((item, i) => (
              <div
                key={item.num}
                className={`p-9 ${i % 2 === 0 ? "border-r border-white/[0.08]" : ""} ${i < 2 ? "border-b border-white/[0.08]" : ""}`}
              >
                <div className="font-display text-4xl font-extrabold text-[#00C9A7] leading-none mb-4">
                  {item.num}
                </div>
                <h3 className="font-display text-[17px] font-bold text-white mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#8DA3B5] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES (white) ── */}
      <section className="bg-[#F7F9FC] py-24 px-[5vw]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#00A88C] mb-4">
              Industry Expertise
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-[#0D1B2A] leading-[1.08] mb-4">
              Industries We Serve
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
              Reliable outsourcing delivered across a broad range of sectors —
              with deep knowledge of what each one demands.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="bg-white border border-slate-200 rounded-xl p-7 text-center hover:border-[#00C9A7]/60 hover:shadow-md transition-all duration-200 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00C9A7]/10 flex items-center justify-center mx-auto mb-4 text-[#00A88C]">
                  {industry.icon}
                </div>
                <h3 className="font-display font-bold text-[14px] text-[#0D1B2A] tracking-tight">
                  {industry.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS (dark navy) ── */}
      <section className="bg-[#0D1B2A] py-24 px-[5vw]">
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#00C9A7] mb-4">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            From Day One
            <br />
            to Done Right
          </h2>
        </div>

        <div className="relative grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {/* connector line */}
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-white/10" />

          {processSteps.map((s) => (
            <div key={s.step} className="text-center px-4 group">
              <div className="w-14 h-14 rounded-full bg-[#1E3A5F] border border-white/10 flex items-center justify-center mx-auto mb-5 relative z-10 font-display text-xl font-extrabold text-[#00C9A7] group-hover:bg-[#00C9A7]/15 group-hover:border-[#00C9A7] transition-all duration-200">
                {s.step}
              </div>
              <h3 className="font-display font-bold text-[15px] text-white mb-2 tracking-tight">
                {s.title}
              </h3>
              <p className="text-[13px] text-[#8DA3B5] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA (teal) ── */}
      <section className="bg-[#F7F9FC] py-24 px-[5vw] text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 60%)",
          }}
        />
        <h2 className="relative font-display text-4xl md:text-6xl font-extrabold tracking-tight text-[#0D1B2A] leading-[1.05] max-w-2xl mx-auto mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="relative text-[#0D1B2A]/70 text-lg max-w-md mx-auto mb-10 leading-relaxed">
          Partner with AJvoicecare for outsourcing that actually delivers —
          reliable, scalable, and built around you.
        </p>
        <Link
          href="/contact"
          className="relative inline-block bg-[#0D1B2A] text-white font-semibold text-[15px] px-9 py-4 rounded-[10px] hover:bg-[#1E3A5F] transition-colors"
        >
          Contact Us Today
        </Link>
      </section>
    </main>
  );
}
