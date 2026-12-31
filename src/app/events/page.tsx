import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubpageHero from "@/components/SubpageHero";
import { weeklyEvents, type ChurchEvent } from "@/lib/events";
import { easternToday, upcomingChurchCalendar2027 } from "@/lib/upcoming-church-events";
import HolidaySchedule from "@/components/HolidaySchedule";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Church Calendar",
  description:
    "Service times, weekly gatherings, and ministries at Liberty Baptist Church in Sarasota, Florida.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Church Calendar | Liberty Baptist Church",
    description: "Weekly gatherings and ministries at Liberty Baptist Church.",
    url: "/events",
    type: "website",
    images: ["/events/cb1c9990-fc72-4144-b8ae-43129a92665f.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Church Calendar | Liberty Baptist Church",
    description: "Weekly gatherings and ministries at Liberty Baptist Church.",
    images: ["/events/cb1c9990-fc72-4144-b8ae-43129a92665f.png"],
  },
};

// To show a live Google Calendar instead of (or above) the lists, paste the
// calendar's embed src here, e.g.
//   "https://calendar.google.com/calendar/embed?src=YOUR_CALENDAR_ID&ctz=America%2FNew_York"
// Leave it "" to show the schedule lists below.
const GCAL_EMBED_SRC = "";

const novemberEvents: (ChurchEvent & { date: string })[] = [
  { date: "2026-11-04", when: "Wednesday, November 4", title: "Deacons’ Meeting", detail: "Church leadership meeting" },
  { date: "2026-11-07", when: "Saturday, November 7", title: "Hope Children’s Home Food Delivery", detail: "9:00 AM" },
  { date: "2026-11-07", when: "Saturday, November 7", title: "Outreach Ministry", detail: "9:30 AM" },
  { date: "2026-11-11", when: "Wednesday, November 11", title: "Deacons’ Meeting", detail: "Veterans Day" },
  { date: "2026-11-14", when: "Saturday, November 14", title: "Outreach Ministry", detail: "9:30 AM" },
  { date: "2026-11-15", when: "Sunday, November 15", title: "Christmas Village Meeting", detail: "Following the morning service" },
  { date: "2026-11-18", when: "Wednesday, November 18", title: "Church Meeting", detail: "" },
  { date: "2026-11-19", when: "Thursday, November 19", title: "Trustees’ Meeting", detail: "5:00 PM" },
  { date: "2026-11-22", when: "Sunday, November 22", title: "Thanksgiving Praise Service", detail: "10:00 AM; no Small Groups" },
  { date: "2026-11-25", when: "Wednesday, November 25", title: "No Wednesday Service", detail: "Thanksgiving week" },
  { date: "2026-11-26", when: "Thursday, November 26", title: "Thanksgiving Day", detail: "" },
];
const decemberEvents: (ChurchEvent & { date: string })[] = [
  { date: "2026-12-04", when: "Friday, December 4", title: "Teen Christmas Progressive Dinner", detail: "5:00–9:00 PM" },
  { date: "2026-12-06", when: "Sunday, December 6", title: "Pastor & Alaina’s 12th Wedding Anniversary", detail: "" },
  { date: "2026-12-09", when: "Wednesday, December 9", title: "Deacons’ Meeting", detail: "" },
  { date: "2026-12-10", when: "Thursday, December 10", title: "Pastor Troy Masterson in LBA Chapel", detail: "11:30 AM" },
  { date: "2026-12-12", when: "Saturday, December 12", title: "Outreach Ministry", detail: "9:30 AM" },
  { date: "2026-12-13", when: "Sunday, December 13", title: "Christmas Village", detail: "5:30–7:30 PM · Free to the public" },
  { date: "2026-12-16", when: "Wednesday, December 16", title: "Annual Church Meeting & Vote", detail: "" },
  { date: "2026-12-18", when: "Friday, December 18", title: "LBA Half Day", detail: "" },
  { date: "2026-12-18", when: "Friday, December 18", title: "Trustees’ Meeting", detail: "5:00 PM" },
  { date: "2026-12-19", when: "Saturday, December 19", title: "No Outreach Ministry", detail: "" },
  { date: "2026-12-20", when: "Sunday, December 20", title: "Christmas Service & Christmas Offering", detail: "One service at 10:00 AM" },
  { date: "2026-12-22", when: "Tuesday, December 22", title: "Pastor & Martha’s 54th Wedding Anniversary", detail: "" },
  { date: "2026-12-23", when: "Wednesday, December 23", title: "No Wednesday Service", detail: "" },
  { date: "2026-12-24", when: "Thursday, December 24", title: "Christmas Eve Candlelight Service", detail: "5:00 PM" },
  { date: "2026-12-26", when: "Saturday, December 26", title: "No Outreach Ministry", detail: "" },
  { date: "2026-12-27", when: "Sunday, December 27", title: "New Year’s Service", detail: "One service at 10:00 AM" },
  { date: "2026-12-30", when: "Wednesday, December 30", title: "No Wednesday Service", detail: "" },
];
const allDatedEvents = [...novemberEvents, ...decemberEvents];


function EventList({ items }: { items: ChurchEvent[] }) {
  return (
    <div className="divide-y divide-cream-dark border-y border-cream-dark">
      {items.map((e) => (
        <div key={e.title} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-5">
          <p className="sm:w-60 flex-shrink-0 text-xs font-bold tracking-[0.16em] uppercase text-gold-dark">
            {e.when}
          </p>
          <div className="sm:flex-grow">
            <h3 className="font-serif text-xl font-semibold text-text-dark leading-tight">
              {e.title}
            </h3>
            {e.detail && <p className="text-sm text-text-body mt-0.5">{e.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EventsPage() {
  const today = easternToday();
  const upcomingEvents = allDatedEvents.filter(({ date }) => date >= today);
  const calendar = upcomingChurchCalendar2027(today).filter(({ events }) => events.length > 0);

  return (
    <>
      <Navbar />
      <main>
        <div className="bg-blue overflow-hidden">
          <img
            src="/events/cb1c9990-fc72-4144-b8ae-43129a92665f.png"
            alt="Liberty Baptist Church Events"
            className="w-full h-auto block"
          />
        </div>

        <section className="py-24 bg-warm-white">
          <div className="max-w-5xl mx-auto px-6">
            {GCAL_EMBED_SRC ? (
              <div className="rounded-2xl border border-cream-dark shadow-sm overflow-hidden bg-white mb-16">
                <iframe
                  title="Liberty Baptist Church Calendar"
                  src={GCAL_EMBED_SRC}
                  className="w-full h-[700px] border-0"
                  loading="lazy"
                />
              </div>
            ) : null}

            <p className="mb-6">
              <a href="#2027-calendar" className="font-semibold text-brown-light underline underline-offset-4">Jump to the 2027 Church Calendar</a>
            </p>

            <HolidaySchedule className="mb-12" today={today} />

            {today <= "2026-12-24" && <div id="christmas-eve" className="mb-12 overflow-hidden rounded-3xl border border-cream-dark bg-cream shadow-sm">
              <img src="/img-5846.png" alt="Candlelight Christmas Eve Service — December 24 at 5:00 PM" className="w-full h-auto block" />
              <div className="p-8 md:p-10">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Thursday, December 24 · 5:00 PM</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">Christmas Eve Candlelight Service</h2>
              <p className="text-text-body leading-relaxed">Join us for a special Christmas Eve candlelight service as we celebrate the birth of Jesus Christ. Bring your family and friends!</p>
              <p className="text-text-body mt-4">Liberty Baptist Church · 4249 Bahia Vista Street, Sarasota, Florida</p>
              </div>
            </div>}

            {today <= "2027-01-05" && <div className="mb-12 p-7 rounded-2xl border border-cream-dark bg-cream">
              <h2 className="font-serif text-2xl font-bold text-text-dark mb-3">Christmas &amp; New Year Schedule</h2>
              {today <= "2027-01-04" && <p className="text-text-body leading-relaxed">Liberty Baptist Academy classes resume Monday, January 4.</p>}
              <p className="text-text-body leading-relaxed">The church office will be on Christmas break through January 5.</p>
            </div>}

            {today <= "2027-01-13" && (
              <div id="pcc-proclaim" className="mb-12 scroll-mt-24 overflow-hidden rounded-3xl border border-cream-dark bg-cream shadow-sm">
                <img src="/events/pcc-proclaim-january-13-2027.jpg" alt="PCC Proclaim Ministry Team — Wednesday, January 13, 2027 at 7:00 PM, Liberty Baptist Church" className="w-full h-auto block" />
                <div className="p-8 md:p-10">
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Wednesday, January 13, 2027 · 7:00 PM</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">PCC Proclaim Ministry Team</h2>
                  <p className="text-text-body leading-relaxed">Join us for an encouraging midweek service featuring special music, testimonies and Bible preaching from Pensacola Christian College’s Proclaim Ministry Team. Everyone is welcome!</p>
                  <p className="text-text-body mt-4">Liberty Baptist Church · 4249 Bahia Vista Street, Sarasota, Florida</p>
                </div>
              </div>
            )}

            {today <= "2027-02-07" && (
              <div id="life-at-liberty" className="mb-12 scroll-mt-24 overflow-hidden rounded-3xl border border-cream-dark bg-cream shadow-sm">
                <img src="/events/life-at-liberty-february-7-2027.png" alt="Life at Liberty — New &amp; Prospective Members Class, Sunday, February 7, 2027 at 5:00 PM. Sign up in the lobby." className="w-full h-auto block" />
                <div className="p-8 md:p-10">
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Sunday, February 7, 2027 · 5:00 PM</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">Life at Liberty Class</h2>
                  <p className="text-text-body leading-relaxed">A class for new and prospective members of Liberty Baptist Church. Sign up in the lobby.</p>
                  <p className="text-text-body mt-4">Liberty Baptist Church · 4249 Bahia Vista Street, Sarasota, Florida</p>
                </div>
              </div>
            )}

            {upcomingEvents.length > 0 && <>
              <h2 className="font-serif text-3xl font-bold text-text-dark mb-8">Other Upcoming Events</h2>
              <EventList items={upcomingEvents} />
            </>}

            <section id="2027-calendar" aria-labelledby="calendar-2027-heading" className="mt-16 scroll-mt-24">
              <h2 id="calendar-2027-heading" className="mb-6 font-serif text-3xl font-bold text-text-dark">2027 Church Calendar</h2>
              <div className="mb-8 rounded-2xl border border-cream-dark bg-cream p-5 sm:p-6">
                <h3 className="mb-2 font-serif text-xl font-bold text-text-dark">Add to your calendar</h3>
                <p className="mb-4 text-sm text-text-body">Subscribe for updates, or download a one-time copy. Events with confirmed start times appear at those times; others are all-day. Check this page for service times and event details.</p>
                <div className="flex flex-wrap gap-3">
                  <a href="webcal://www.lbcsarasota.com/events/2027.ics" className="rounded-full bg-brown-light px-4 py-2 text-sm font-semibold text-white">Subscribe on iPhone or Mac</a>
                  <a href="/events/2027.ics" download="Liberty-Baptist-2027.ics" className="rounded-full border border-brown-light px-4 py-2 text-sm font-semibold text-brown-light">Download calendar (.ics)</a>
                </div>
                <details className="mt-4 text-sm text-text-body">
                  <summary className="cursor-pointer font-semibold text-brown-light">Add to Google Calendar</summary>
                  <p className="mt-2">On a computer, open <a href="https://calendar.google.com/" className="underline underline-offset-2">Google Calendar</a>. Beside <strong>Other calendars</strong>, choose <strong>+</strong> → <strong>From URL</strong>. Paste the link below, then select <strong>Add calendar</strong>.</p>
                  <input aria-label="Calendar subscription URL" readOnly value="https://www.lbcsarasota.com/events/2027.ics" className="mt-2 w-full max-w-lg select-all rounded-lg border border-cream-dark bg-white px-3 py-2 text-text-dark" />
                  <p className="mt-2">You can also paste this link into <strong>Add Subscription Calendar</strong> in Apple Calendar.</p>
                </details>
              </div>
              <nav aria-label="Jump to a month" className="mb-8 flex flex-wrap gap-2">
                {calendar.map(({ month }) => (
                  <a key={month} href={`#calendar-2027-${month.toLowerCase()}`} aria-label={month} className="rounded-full border border-cream-dark px-3 py-2 text-sm font-semibold text-brown-light hover:underline">
                    {month.slice(0, 3)}
                  </a>
                ))}
              </nav>
              <div className="grid gap-5 md:grid-cols-2">
                {calendar.map(({ month, events }) => (
                  <section key={month} id={`calendar-2027-${month.toLowerCase()}`} className="scroll-mt-24 rounded-2xl border border-cream-dark bg-cream p-5 sm:p-6">
                    <h3 className="mb-3 font-serif text-2xl font-bold text-text-dark">{month}</h3>
                    <ul className="divide-y divide-cream-dark">
                      {events.map(({ day, title, detail, registrationUrl, eventUrl }) => (
                        <li key={`${day}-${title}`} className="flex gap-4 py-3">
                          <span className="w-12 shrink-0 font-bold tabular-nums text-gold-dark">
                            <span className="sr-only">{month} </span>{day}
                          </span>
                          <div>
                            <p className="font-semibold leading-snug text-text-dark">{title}</p>
                            {detail && <p className="mt-1 text-sm text-text-body">{detail}</p>}
                            {registrationUrl && (
                              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                                <a href={registrationUrl} className="font-semibold text-brown-light underline underline-offset-4">Registration information</a>
                                {eventUrl && <a href={eventUrl} className="font-semibold text-brown-light underline underline-offset-4">Facebook event details</a>}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </section>

            <h2 className="font-serif text-3xl font-bold text-text-dark mt-16 mb-8">
              Weekly Gatherings
            </h2>
            <EventList items={weeklyEvents} />

            <div className="mt-16 p-8 bg-cream rounded-2xl border border-cream-dark text-center">
              <h3 className="font-serif text-2xl font-bold text-text-dark mb-3">
                Special Events &amp; Announcements
              </h3>
              <p className="text-text-body leading-relaxed mb-6 max-w-2xl mx-auto">
                Retreats, fellowships, baby showers, holiday services, and other special events are
                announced from the pulpit and on our Facebook page. Follow along so you never miss
                what&rsquo;s happening in the church family — and call the office anytime for the
                most current calendar.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://facebook.com/LBCsarasota"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brown-light text-white font-semibold text-sm tracking-wide uppercase px-8 py-3.5 rounded-full hover:bg-brown hover:-translate-y-0.5 hover:shadow-lg transition-all"
                >
                  Follow on Facebook
                </a>
                <a
                  href="tel:+19413718239"
                  className="inline-block text-brown-light font-semibold text-sm tracking-wide uppercase px-8 py-3.5 rounded-full border-2 border-brown-light/40 hover:border-brown-light transition-all"
                >
                  Call (941) 371-8239
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}