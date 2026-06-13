import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#0D1B2A]/95 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-[22px] font-extrabold tracking-tight text-white">
            AJ<span className="text-[#00C9A7]">voice</span>care
          </h1>
          <p className="text-[11px] text-white/80">
            Professional BPO Solutions
          </p>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link
            href="/"
            className="text-[14px] text-white hover:text-[#00C9A7] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-[14px] text-white hover:text-[#00C9A7] transition-colors"
          >
            About
          </Link>
          <Link
            href="/services"
            className="text-[14px] text-white hover:text-[#00C9A7] transition-colors"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="text-[14px] text-white hover:text-[#00C9A7] transition-colors"
          >
            Contact
          </Link>
        </div>

        <Link
          href="/admin/login"
          className="bg-[#00C9A7] text-[#0D1B2A] font-semibold text-[14px] px-5 py-2.5 rounded-xl hover:bg-[#00b898] transition-colors"
        >
          Admin Login
        </Link>
      </nav>
    </header>
  );
}
