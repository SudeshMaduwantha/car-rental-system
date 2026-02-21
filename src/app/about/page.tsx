import Link from "next/link";
import Image from "next/image";

const team = [
  { name: "Sudesh Pathirana", role: "Founder & CEO", initials: "SP", color: "bg-blue-600" },
  { name: "Kasun Fernando", role: "Fleet Manager", initials: "KF", color: "bg-indigo-600" },
  { name: "Nishani Silva", role: "Customer Relations", initials: "NS", color: "bg-violet-600" },
];

const values = [
  { icon: "🛡️", title: "Safety First", desc: "All vehicles are regularly inspected, insured, and maintained to the highest standards." },
  { icon: "💎", title: "Premium Fleet", desc: "From city compacts to luxury SUVs — we maintain a diverse, top-condition fleet." },
  { icon: "🕐", title: "24/7 Support", desc: "Our team is always on call. Need help at 3 AM? We've got you covered." },
  { icon: "💰", title: "Best Price Guarantee", desc: "Transparent pricing, no hidden charges. Best rates in Sri Lanka." },
  { icon: "🌱", title: "Eco-Friendly Options", desc: "Hybrid and electric vehicles available to reduce your carbon footprint." },
  { icon: "📍", title: "Island-Wide Service", desc: "Flexible pick-up and drop-off across all major cities in Sri Lanka." },
];

const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "50+", label: "Cars in Fleet" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative min-h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80"
          alt="About CarRent SL"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-gray-950/75 via-gray-900/65 to-gray-950/80" />
        <div className="max-w-4xl mx-auto text-center relative px-6 py-24">
          <span className="bg-blue-500/20 text-blue-300 text-xs font-bold px-4 py-1.5 rounded-full border border-blue-500/30 mb-6 inline-block uppercase tracking-widest">About Us</span>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight text-white">
            Sri Lanka&apos;s Most <span className="text-blue-400">Trusted</span> Car Rental
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Since 2019, CarRent SL has been connecting travellers and locals with premium vehicles across the island — with zero hassle and full transparency.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-black text-blue-600 mb-1">{s.value}</p>
              <p className="text-sm text-gray-500 font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Our Story</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6 leading-tight">Started with a single car, built a fleet</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              CarRent SL started in 2019 with one goal: make car rental in Sri Lanka simple, fair, and reliable. What began as a small operation in Colombo has grown into an island-wide service with over 50 vehicles.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We believe renting a car should feel as easy as hailing a cab — but with the comfort and freedom of your own vehicle. No paperwork nightmares, no surprise charges.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every car in our fleet is hand-picked, regularly serviced, and fully insured. Whether you&apos;re exploring Sigiriya or commuting in Colombo, we&apos;ve got the right car for you.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-600 rounded-3xl p-8 text-white flex flex-col justify-end aspect-square">
              <p className="text-5xl font-black">50+</p>
              <p className="text-blue-200 font-semibold text-sm mt-1">Vehicles</p>
            </div>
            <div className="bg-gray-900 rounded-3xl p-8 text-white flex flex-col justify-end aspect-square">
              <p className="text-5xl font-black">5+</p>
              <p className="text-gray-400 font-semibold text-sm mt-1">Years</p>
            </div>
            <div className="bg-indigo-50 rounded-3xl p-8 text-indigo-900 flex flex-col justify-end aspect-square">
              <p className="text-5xl font-black text-indigo-600">500+</p>
              <p className="text-indigo-400 font-semibold text-sm mt-1">Customers</p>
            </div>
            <div className="bg-blue-50 rounded-3xl p-8 text-blue-900 flex flex-col justify-end aspect-square">
              <p className="text-5xl font-black text-blue-600">98%</p>
              <p className="text-blue-400 font-semibold text-sm mt-1">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Built on trust, driven by service</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="text-lg font-black text-gray-900 mt-4 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">The Team</span>
          <h2 className="text-4xl font-black text-gray-900 mt-2">People behind the wheel</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((m) => (
            <div key={m.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center hover:shadow-lg transition-shadow">
              <div className={`w-20 h-20 ${m.color} rounded-full flex items-center justify-center text-white text-2xl font-black mx-auto mb-4`}>
                {m.initials}
              </div>
              <h3 className="text-lg font-black text-gray-900">{m.name}</h3>
              <p className="text-blue-600 text-sm font-bold mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20 px-6 text-center text-white">
        <h2 className="text-4xl font-black mb-4">Ready to hit the road?</h2>
        <p className="text-blue-100 mb-8 text-lg">Browse our fleet and book your perfect car today.</p>
        <Link href="/">
          <button className="bg-white text-blue-600 font-black px-10 py-4 rounded-2xl hover:bg-blue-50 transition shadow-xl text-lg">
            Browse Cars →
          </button>
        </Link>
      </section>
    </main>
  );
}
