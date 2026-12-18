import { churchCalendar2027 } from "@/lib/church-calendar-2027";

const easternDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
});

export function easternToday(now = new Date()) {
  return easternDate.format(now);
}

export function churchDate2027(month: number, day: number) {
  return new Date(Date.UTC(2027, month, day)).toISOString().slice(0, 10);
}

export function upcomingChurchCalendar2027(today = easternToday()) {
  return churchCalendar2027.map(({ month, events }, index) => ({
    month,
    events: events.filter(({ day }) => {
      const last = Number(day.split(/[–-]/).at(-1));
      return churchDate2027(index, last) >= today;
    }),
  }));
}
