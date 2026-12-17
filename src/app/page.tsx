import Navbar from "@/components/Navbar";
import PreachingHero from "@/components/PreachingHero";
import ServiceTimes from "@/components/ServiceTimes";
import LatestSermon from "@/components/LatestSermon";
import SignatureEvents from "@/components/SignatureEvents";
import Connect from "@/components/Connect";
import Missions from "@/components/Missions";
import Welcome from "@/components/Welcome";
import LifeAtLiberty from "@/components/LifeAtLiberty";
import Footer from "@/components/Footer";

const churchSchema = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "Liberty Baptist Church",
  alternateName: "Liberty Baptist Church of Sarasota",
  url: "https://lbcsarasota.elijahdesent.com",
  image: "https://lbcsarasota.elijahdesent.com/og-image.jpg",
  slogan: "Biblical Preaching. Compassionate Community. Reverent Worship.",
  description:
    "Liberty Baptist Church is a Bible-preaching church family in Sarasota, Florida. Sunday Small Groups meet at 9:00 AM, Morning Worship at 10:00 AM, and Wednesday Bible Study, Teens, and kids4Truth meet at 7:00 PM.",
  foundingDate: "1978-08-06",
  telephone: "+1-941-371-8239",
  email: "office@lbcsarasota.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4249 Bahia Vista Street",
    addressLocality: "Sarasota",
    addressRegion: "FL",
    postalCode: "34232",
    addressCountry: "US",
  },
  sameAs: [
    "https://facebook.com/LBCsarasota",
    "https://www.youtube.com/@libertybaptistchurchsaraso3117",
    "https://www.instagram.com/lbcsarasota",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "11:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Wednesday",
      opens: "19:00",
      closes: "20:30",
    },
  ],
};

export const revalidate = 60;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(churchSchema) }}
      />
      <Navbar />
      <main>
        <PreachingHero />
        <Welcome />
        <section id="christmas-schedule" aria-label="Holiday service times" className="mx-auto mb-10 max-w-5xl px-6">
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
        <ServiceTimes />
        <LatestSermon />
        <SignatureEvents />
        <Connect />
        <Missions />
        <LifeAtLiberty />
      </main>
      <Footer />
    </>
  );
}
