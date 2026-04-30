import { useState } from "react";
export default function StayConnected() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="bg-charcoal-800 py-20">
      <div className="max-w-2xl mx-auto px-6 flex flex-col items-center text-center">
        <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-5">Keep Up With Us</p>
        <h2 className="text-white text-3xl lg:text-4xl font-bold leading-snug mb-4">
          Stay In The Loop
        </h2>
        <p className="text-white/50 text-base font-light leading-relaxed mb-10 max-w-lg">
          Never miss a service, event, or update. Get the latest from Grace Community delivered straight to your inbox.
        </p>

        {done ? (
          <p className="text-gold font-semibold text-base">You're subscribed. See you Sunday!</p>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yourname@email.com"
              className="flex-1 h-12 px-4 bg-white border border-white/20 focus:border-white/50 outline-none text-charcoal-800 text-sm placeholder:text-charcoal-400 transition-colors"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-gold-light text-charcoal-900 font-bold text-sm tracking-wider px-7 py-3 transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}