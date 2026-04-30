import { useState } from "react";

export default function ConnectSection() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <section id="connect" className="bg-white py-28">
        <div className="max-w-xl mx-auto px-6 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">Thank You</p>
          <h2 className="font-inter text-charcoal-800 text-3xl font-bold mb-4">We'll be in touch soon.</h2>
          <p className="text-charcoal-400 text-base">Someone from our team will reach out to you within a couple of days.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="connect" className="bg-white py-28">
      <div className="max-w-2xl mx-auto px-6">
        {/* Heading — Crossroads all-caps style */}
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">Reach Out</p>
          <h2 className="text-charcoal-800 text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-tight uppercase leading-tight mb-4">
            We'd Love to Hear From You
          </h2>
          <p className="text-charcoal-400 text-base font-light leading-relaxed max-w-lg mx-auto">
            Fill out the form below to connect with us.
          </p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-2">
                First Name
              </label>
              <input
                type="text"
                required
                placeholder="First name"
                className="w-full h-12 px-4 bg-transparent border border-charcoal-200 focus:border-charcoal-600 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-300 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-2">
                Last Name
              </label>
              <input
                type="text"
                required
                placeholder="Last name"
                className="w-full h-12 px-4 bg-transparent border border-charcoal-200 focus:border-charcoal-600 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-300 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full h-12 px-4 bg-transparent border border-charcoal-200 focus:border-charcoal-600 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-300 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="(555) 123-4567"
              className="w-full h-12 px-4 bg-transparent border border-charcoal-200 focus:border-charcoal-600 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-300 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-2">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="How can we help you?"
              className="w-full px-4 py-3 bg-transparent border border-charcoal-200 focus:border-charcoal-600 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-300 resize-none transition-colors"
            />
          </div>

          {/* Checkbox */}
          <label className="flex items-start gap-3 cursor-pointer group mt-1">
            <div className="relative mt-0.5 shrink-0">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="sr-only"
              />
              <div
                className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                  agreed ? "bg-gold border-gold" : "border-charcoal-300 group-hover:border-charcoal-500"
                }`}
              >
                {agreed && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 8">
                    <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </div>
            <span className="text-charcoal-500 text-sm leading-relaxed">
              I'd like to receive weekly updates and event announcements via email.
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-gold hover:bg-gold-light text-charcoal-900 font-bold text-sm tracking-[0.15em] uppercase py-4 transition-colors duration-200 mt-2"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}