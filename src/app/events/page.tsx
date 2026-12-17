import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubpageHero from "@/components/SubpageHero";
import { weeklyEvents, type ChurchEvent } from "@/lib/events";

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

const churchCalendar2027 = [
  { month: "January", events: [
    { day: "3", title: "Victory Sunday", detail: "" },
    { day: "10", title: "Vision Sunday", detail: "" },
    { day: "31", title: "Communion", detail: "" },
  ] },
  { month: "February", events: [
    { day: "21", title: "Revival Breakfast", detail: "" },
    { day: "21–24", title: "Revival Meeting", detail: "" },
    { day: "28", title: "Dr. Jackson’s 75th Birthday", detail: "" },
  ] },
  { month: "March", events: [
    { day: "7", title: "Car Show", detail: "" },
    { day: "14", title: "Daylight Saving Time Begins", detail: "" },
    { day: "26", title: "Camp Car Wash Fundraiser", detail: "" },
    { day: "28", title: "Easter", detail: "" },
  ] },
  { month: "April", events: [
    { day: "10", title: "Spring Cleaning Day", detail: "" },
    { day: "25", title: "Annual Workers’ Meeting", detail: "" },
  ] },
  { month: "May", events: [
    { day: "9", title: "Mother’s Day & Baby Dedication", detail: "No Sunday School" },
    { day: "23", title: "Communion", detail: "" },
    { day: "26", title: "Summer Kids’ Club Begins", detail: "" },
    { day: "30", title: "Memorial Day Picnic", detail: "" },
  ] },
  { month: "June", events: [
    { day: "20", title: "Father’s Day", detail: "No Sunday School" },
  ] },
  { month: "July", events: [
    { day: "19–23", title: "Teen Extreme Camp at PCC", detail: "" },
    { day: "25", title: "Super Summer Spectacular (VBS) with Rob Watkins", detail: "" },
  ] },
  { month: "August", events: [
    { day: "10", title: "Pastor Aiken’s Birthday", detail: "" },
    { day: "13–14", title: "“I Still Do” Couples Retreat", detail: "Rosen Shingle Creek, Orlando · Hosted by Gainesville Baptist Church · Registration opens in spring; register and pay by July 12, 2027.", registrationUrl: "https://www.gainesvillebaptistchurch.com/couples_retreat", eventUrl: "https://www.facebook.com/share/1ECvC7pbJe/?mibextid=wwXIfr" },
    { day: "28", title: "Church-wide Clean Up", detail: "" },
    { day: "29", title: "Communion", detail: "" },
  ] },
  { month: "September", events: [
    { day: "12", title: "Liberty Baptist 49th Anniversary Sunday", detail: "" },
    { day: "26", title: "Missions Emphasis Begins", detail: "" },
    { day: "28", title: "Alaina Aiken’s Birthday", detail: "" },
  ] },
  { month: "October", events: [
    { day: "3", title: "Missions Breakfast", detail: "" },
    { day: "10", title: "Faith Promise Sunday & International Banquet", detail: "" },
    { day: "24", title: "Trunk or Treat Outreach", detail: "" },
    { day: "31", title: "Communion", detail: "" },
  ] },
  { month: "November", events: [
    { day: "4", title: "Martha Jackson’s Birthday", detail: "" },
    { day: "7", title: "Daylight Saving Time Ends", detail: "" },
    { day: "21", title: "Thanksgiving Praise Service", detail: "No Sunday School" },
    { day: "24", title: "No Midweek Service", detail: "" },
  ] },
  { month: "December", events: [
    { day: "6", title: "Aikens’ Anniversary", detail: "" },
    { day: "12", title: "Christmas Village", detail: "" },
    { day: "19", title: "Christmas Service", detail: "" },
    { day: "22", title: "Jacksons’ Anniversary", detail: "" },
    { day: "22", title: "No Midweek Service", detail: "" },
    { day: "24", title: "Christmas Eve Candlelight Service", detail: "" },
    { day: "26", title: "No Sunday School", detail: "" },
    { day: "29", title: "No Midweek Service", detail: "" },
  ] },
];

function getUpcomingEvents<T extends ChurchEvent & { date: string }>(events: T[]) {
  const today = new Date();
  const easternToday = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(today);

  return events.filter((event) => event.date >= easternToday);
}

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
  const upcomingEvents = getUpcomingEvents(allDatedEvents);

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

            <section id="christmas-schedule" aria-label="Holiday service times" className="mb-12">
              <div className="grid items-center gap-6 rounded-3xl border border-cream-dark bg-cream p-5 shadow-sm sm:grid-cols-2 sm:p-8">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">December 20–30</p>
                  <h2 className="mb-4 font-serif text-3xl font-bold text-text-dark">Christmas Service Schedule</h2>
                  <ul className="space-y-2 text-text-body">
                    <li><strong>Sunday, December 20:</strong> Morning Worship at 10:00 AM</li>
                    <li><strong>Thursday, December 24:</strong> Christmas Eve Candlelight at 5:00 PM</li>
                    <li><strong>Sunday, December 27:</strong> Morning Worship at 10:00 AM</li>
                  </ul>
                  <div className="mt-5 space-y-1 border-t border-cream-dark pt-4 text-text-body">
                    <p><strong>No Sunday School (Small Groups):</strong> December 20 or 27</p>
                    <p><strong>No midweek service:</strong> December 23 or 30</p>
                  </div>
                </div>
                <a href="/events/christmas-services-2026.webp" aria-label="Open the Christmas service schedule graphic at full size" className="block w-full max-w-[25rem] justify-self-center">
                  <img src="/events/christmas-services-2026.webp" alt="" width={1000} height={1250} className="block h-auto w-full rounded-xl" />
                </a>
              </div>
            </section>

            <div id="christmas-village" className="mb-16 overflow-hidden rounded-3xl border border-cream-dark bg-cream shadow-sm">
              <img
                src="/events/b037a8ad-2efb-4640-b0cd-7b28f018e2e2.png"
                alt="Christmas Village — December 13, 5:30–7:30 PM, free to the public"
                className="w-full h-auto block"
              />
              <div className="p-8 md:p-10">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Sunday, December 13 · 5:30–7:30 PM</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">Christmas Village</h2>
                <p className="font-bold text-text-dark mb-3">Free to the Public</p>
                <p className="text-text-body leading-relaxed max-w-3xl">Bring the whole family for crafts, games, a gift for every child, food, hot chocolate, apple cider, and much more!</p>
                <p className="text-text-body mt-4">Liberty Baptist Church · 4249 Bahia Vista Street at McIntosh, Sarasota, Florida</p>
              </div>
            </div>

            <div id="christmas-eve" className="mb-12 overflow-hidden rounded-3xl border border-cream-dark bg-cream shadow-sm">
              <img src="/img-5846.png" alt="Candlelight Christmas Eve Service — December 24 at 5:00 PM" className="w-full h-auto block" />
              <div className="p-8 md:p-10">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Thursday, December 24 · 5:00 PM</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-dark mb-4">Christmas Eve Candlelight Service</h2>
              <p className="text-text-body leading-relaxed">Join us for a special Christmas Eve candlelight service as we celebrate the birth of Jesus Christ. Bring your family and friends!</p>
              <p className="text-text-body mt-4">Liberty Baptist Church · 4249 Bahia Vista Street, Sarasota, Florida</p>
              </div>
            </div>

            <div className="mb-12 p-7 rounded-2xl border border-cream-dark bg-cream">
              <h2 className="font-serif text-2xl font-bold text-text-dark mb-3">Christmas &amp; New Year Schedule</h2>
              <p className="text-text-body leading-relaxed">Liberty Baptist Academy classes resume Monday, January 4. The church office will be on Christmas break through January 5. There will be no Wednesday services on December 23 or 30, and no Outreach Ministry on December 19 or 26. December 20 and 27 will each have one Sunday service at 10:00 AM.</p>
            </div>

            <h2 className="font-serif text-3xl font-bold text-text-dark mb-8">
              Other Upcoming Events
            </h2>
            <EventList items={upcomingEvents} />

            <section id="2027-calendar" aria-labelledby="calendar-2027-heading" className="mt-16 scroll-mt-24">
              <h2 id="calendar-2027-heading" className="mb-6 font-serif text-3xl font-bold text-text-dark">2027 Church Calendar</h2>
              <nav aria-label="Jump to a month" className="mb-8 flex flex-wrap gap-2">
                {churchCalendar2027.map(({ month }) => (
                  <a key={month} href={`#calendar-2027-${month.toLowerCase()}`} aria-label={month} className="rounded-full border border-cream-dark px-3 py-2 text-sm font-semibold text-brown-light hover:underline">
                    {month.slice(0, 3)}
                  </a>
                ))}
              </nav>
              <div className="grid gap-5 md:grid-cols-2">
                {churchCalendar2027.map(({ month, events }) => (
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