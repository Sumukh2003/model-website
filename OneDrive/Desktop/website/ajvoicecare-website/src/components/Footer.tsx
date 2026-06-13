import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-bold">AJvoicecare</h3>

            <p className="text-slate-400 mt-4">
              Professional BPO services helping businesses improve efficiency
              and customer satisfaction.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>

            <div className="space-y-2 text-slate-400">
              <Link href="/">Home</Link>
              <br />
              <Link href="/about">About</Link>
              <br />
              <Link href="/services">Services</Link>
              <br />
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>

            <div className="space-y-2 text-slate-400">
              <p>Customer Support</p>
              <p>Data Entry</p>
              <p>Back Office Operations</p>
              <p>Lead Generation</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>

            <div className="space-y-2 text-slate-400">
              <p>info@ajvoicecare.com</p>
              <p>+91 XXXXX XXXXX</p>
              <p>India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-slate-500">
          © {new Date().getFullYear()} AJvoicecare. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
