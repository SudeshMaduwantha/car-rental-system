import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <h2 className="text-2xl font-black text-white mb-3">CarRent SL</h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Sri Lanka&apos;s most trusted car rental service. Premium fleet, transparent pricing, island-wide coverage.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Instagram", "WhatsApp"].map((s) => (
                <div key={s} className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition cursor-pointer" title={s}>
                  {s === "Facebook" && <span className="text-sm font-black">f</span>}
                  {s === "Instagram" && <span className="text-sm">📷</span>}
                  {s === "WhatsApp" && <span className="text-sm">💬</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/admin", label: "Admin Panel" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Car Types */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Our Fleet</h3>
            <ul className="space-y-3 text-sm">
              {["Hybrid Cars", "Electric Cars", "Petrol Cars", "Diesel Cars", "SUVs", "Sedans"].map((c) => (
                <li key={c}>
                  <Link href={`/?type=${c.split(" ")[0]}`} className="text-gray-400 hover:text-white transition">{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">📍</span>
                <span className="text-gray-400">42/3 Galle Road, Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-base">📞</span>
                <a href="tel:+94771234567" className="text-gray-400 hover:text-white transition">+94 77 123 4567</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-base">📧</span>
                <a href="mailto:hello@carrentsl.lk" className="text-gray-400 hover:text-white transition">hello@carrentsl.lk</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">🕐</span>
                <span className="text-gray-400">Mon–Sun: 7:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} CarRent SL. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <Link href="/about" className="text-gray-500 hover:text-white transition">Privacy Policy</Link>
            <Link href="/about" className="text-gray-500 hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
