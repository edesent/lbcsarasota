import { easternToday } from "@/lib/upcoming-church-events";

const services = [
  { date: "2026-12-20", label: "Sunday, December 20", text: "Morning Worship at 10:00 AM" },
  { date: "2026-12-24", label: "Thursday, December 24", text: "Christmas Eve Candlelight at 5:00 PM" },
  { date: "2026-12-27", label: "Sunday, December 27", text: "Morning Worship at 10:00 AM" },
];

const sundays = [{ day: 20, date: "2026-12-20" }, { day: 27, date: "2026-12-27" }];
const midweeks = [{ day: 23, date: "2026-12-23" }, { day: 30, date: "2026-12-30" }];

export default function HolidaySchedule({ className, today = easternToday() }: { className: string; today?: string }) {
  const upcoming = services.filter(({ date }) => date >= today);
  const noClass = sundays.filter(({ date }) => date >= today).map(({ day }) => day);
  const noMidweek = midweeks.filter(({ date }) => date >= today).map(({ day }) => day);
  const showGraphic = today <= "2026-12-20";
  if (!upcoming.length && !noClass.length && !noMidweek.length) return null;
  return (
    <section id="christmas-schedule" aria-label="Holiday service times" className={className}>
      <div className={`grid items-center gap-6 rounded-3xl border border-cream-dark bg-cream p-5 shadow-sm sm:p-8 ${showGraphic ? "sm:grid-cols-2" : ""}`}>
        <div>
          {showGraphic && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">December 20–30</p>}
          <h2 className="mb-4 font-serif text-3xl font-bold text-text-dark">Christmas Service Schedule</h2>
          {upcoming.length > 0 && <ul className="space-y-2 text-text-body">
            {upcoming.map(({ date, label, text }) => <li key={date}><strong>{label}:</strong> {text}</li>)}
          </ul>}
          {(noClass.length > 0 || noMidweek.length > 0) && <div className="mt-5 space-y-1 border-t border-cream-dark pt-4 text-text-body">
            {noClass.length > 0 && <p><strong>No Sunday School (Small Groups):</strong> December {noClass.join(" or ")}</p>}
            {noMidweek.length > 0 && <p><strong>No midweek service:</strong> December {noMidweek.join(" or ")}</p>}
          </div>}
        </div>
        {showGraphic && <a href="/events/christmas-services-2026.webp" aria-label="Open the Christmas service schedule graphic at full size" className="block w-full max-w-[25rem] justify-self-center">
          <img src="/events/christmas-services-2026.webp" alt="" width={1000} height={1250} className="block h-auto w-full rounded-xl" />
        </a>}
      </div>
    </section>
  );
}
