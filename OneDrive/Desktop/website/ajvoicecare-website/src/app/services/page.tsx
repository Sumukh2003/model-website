import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="bg-[#0D1B2A] min-h-screen">
      {/* Header */}
      <section className="bg-[#0F2236] py-24 px-[5vw] text-center border-b border-white/[0.06]">
        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#00C9A7] mb-4">
          What We Do
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05] mb-5">
          Our Services
        </h1>
        <p className="text-[#8DA3B5] text-lg max-w-xl mx-auto leading-relaxed">
          End-to-end outsourcing solutions tailored to your scale, industry, and
          growth ambitions.
        </p>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
