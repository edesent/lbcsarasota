import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const upcomingEvents = [
  { label: "Christmas Service & Christmas Offering", detail: "Sunday, December 20 — one service at 10:00 AM." },
  { label: "Christmas Eve Candlelight Service", detail: "Thursday, December 24 at 5:00 PM." },
  { label: "New Year’s Service", detail: "Sunday, December 27 — one service at 10:00 AM." },
];

export default function SignatureEvents() {
  const now = Date.now();
  const villageOver = now >= Date.parse("2026-12-14T00:00:00-05:00");
  const eveOver = now >= Date.parse("2026-12-25T00:00:00-05:00");
  return (
    <section id="events" className="py-24 md:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-gold-dark mb-3">
              What&rsquo;s Next at Liberty
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-dark leading-snug">
              Join Us for Our <em className="text-brown-light italic">Next Big Day.</em>
            </h2>
            <p className="text-text-body mt-4 leading-relaxed">
              We&rsquo;d love to have you with us. Here&rsquo;s the next special event on the calendar at Liberty.
            </p>
          </div>
        </AnimateOnScroll>

        {!villageOver ? (
        <AnimateOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-brown-deep shadow-xl mb-8">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] items-center">
              <img
                src="/events/b037a8ad-2efb-4640-b0cd-7b28f018e2e2.png"
                alt="Christmas Village — December 13, 5:30–7:30 PM, free to the public"
                className="w-full h-auto block"
              />
              <div className="p-9 md:p-14 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-gold-light mb-4">
                  Sunday, December 13 · 5:30–7:30 PM
                </span>
                <h3 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-3">
                  Christmas Village
                </h3>
                <p className="font-serif text-xl md:text-2xl italic text-gold-light mb-5">
                  Free to the Public
                </p>
                <p className="text-white/78 leading-relaxed mb-7 max-w-2xl">
                  Bring the whole family for crafts, games, a gift for every child, food, hot chocolate, apple cider, and much more! Join us at 4249 Bahia Vista Street at McIntosh in Sarasota.
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-white/80 mb-8">
                  <span className="rounded-full border border-white/20 px-4 py-2">December 13</span>
                  <span className="rounded-full border border-white/20 px-4 py-2">5:30–7:30 PM</span>
                  <span className="rounded-full border border-white/20 px-4 py-2">Sarasota, Florida</span>
                </div>
                <a
                  href="/events#christmas-village"
                  className="inline-block self-start bg-gold text-brown-deep font-semibold text-sm tracking-wide uppercase px-8 py-3.5 rounded-full hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-lg transition-all"
                >
                  Event Details
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
        ) : !eveOver ? (
        <AnimateOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-brown-deep shadow-xl mb-8">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] items-center">
              <img
                src="/img-5846.png"
                alt="Candlelight Christmas Eve Service — December 24 at 5:00 PM"
                className="w-full h-auto block"
              />
              <div className="p-9 md:p-14 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-gold-light mb-4">
                  Thursday, December 24 · 5:00 PM
                </span>
                <h3 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-3">
                  Candlelight Christmas Eve Service
                </h3>
                <p className="font-serif text-xl md:text-2xl italic text-gold-light mb-5">
                  A beautiful, meaningful service
                </p>
                <p className="text-white/78 leading-relaxed mb-7 max-w-2xl">
                  Join us as we celebrate the birth of Jesus Christ. Bring your family and friends to 4249 Bahia Vista Street in Sarasota.
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-white/80 mb-8">
                  <span className="rounded-full border border-white/20 px-4 py-2">December 24</span>
                  <span className="rounded-full border border-white/20 px-4 py-2">5:00 PM</span>
                  <span className="rounded-full border border-white/20 px-4 py-2">Sarasota, Florida</span>
                </div>
                <a
                  href="/events#christmas-eve"
                  className="inline-block self-start bg-gold text-brown-deep font-semibold text-sm tracking-wide uppercase px-8 py-3.5 rounded-full hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-lg transition-all"
                >
                  Event Details
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
        ) : null}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
          {upcomingEvents.map((event, i) => (
            <AnimateOnScroll key={event.label} delay={i * 90}>
              <div className="h-full p-7 bg-cream rounded-2xl border border-cream-dark shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">
                  Coming Up
                </p>
                <h3 className="font-serif text-xl font-semibold text-text-dark mb-2 leading-tight">
                  {event.label}
                </h3>
                <p className="text-sm text-text-body leading-relaxed">{event.detail}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={200}>
          <div className="text-center">
            <Link
              href="/events"
              className="inline-block text-brown-light font-semibold text-sm tracking-wide uppercase px-9 py-3.5 rounded-full border-2 border-brown-light/40 hover:border-brown-light hover:-translate-y-0.5 transition-all"
            >
              See the Full Church Calendar
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}