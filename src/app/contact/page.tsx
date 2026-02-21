"use client";

import { useState } from "react";
import Image from "next/image";

const contactDetails = [
  { icon: "📍", label: "Address", value: "42/3 Galle Road, Colombo 03, Sri Lanka" },
  { icon: "📞", label: "Phone", value: "+94 77 123 4567" },
  { icon: "📧", label: "Email", value: "hello@carrentsl.lk" },
  { icon: "🕐", label: "Hours", value: "Mon–Sun: 7:00 AM – 9:00 PM" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative min-h-72 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1800&q=80"
          alt="Contact CarRent SL"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-gray-950/75 via-gray-900/65 to-gray-950/80" />
        <div className="max-w-3xl mx-auto text-center relative px-6 py-24">
          <span className="bg-blue-500/20 text-blue-300 text-xs font-bold px-4 py-1.5 rounded-full border border-blue-500/30 mb-6 inline-block uppercase tracking-widest">Contact</span>
          <h1 className="text-5xl font-black mb-4 text-white">Get in Touch</h1>
          <p className="text-xl text-gray-300">Questions, bookings, or feedback — we&apos;re here to help.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">We&apos;d love to hear from you</h2>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Fill out the form and our team will get back to you within 24 hours. For urgent requests, give us a call directly.
            </p>

            <div className="space-y-6">
              {contactDetails.map((d) => (
                <div key={d.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-xl shrink-0">{d.icon}</div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">{d.label}</p>
                    <p className="text-gray-900 font-semibold">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-10 rounded-2xl overflow-hidden bg-blue-50 border border-blue-100 h-56 flex items-center justify-center">
              <div className="text-center text-blue-400">
                <p className="text-5xl mb-2">🗺️</p>
                <p className="font-bold">Colombo 03, Sri Lanka</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center h-full flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-6">✅</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-blue-600 font-bold hover:underline text-sm">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">First Name *</label>
                    <input required placeholder="Kasun" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Last Name *</label>
                    <input required placeholder="Perera" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Email *</label>
                  <input type="email" required placeholder="kasun@example.com" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Phone</label>
                  <input type="tel" placeholder="+94 77 000 0000" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Subject *</label>
                  <select required className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none text-sm">
                    <option value="">Select a topic</option>
                    <option>Booking Enquiry</option>
                    <option>Pricing Question</option>
                    <option>Vehicle Availability</option>
                    <option>Complaint / Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Message *</label>
                  <textarea required rows={5} placeholder="Write your message here..." className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-black hover:bg-blue-700 transition disabled:opacity-60 text-sm">
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
