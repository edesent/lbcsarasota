import { upcomingChurchCalendar2027 } from "@/lib/upcoming-church-events";

export const dynamic = "force-static";
export const revalidate = 60;

const calendarUrl = "https://www.lbcsarasota.com/events#2027-calendar";
const utf8 = new TextEncoder();

function text(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

function date(month: number, day: number) {
  return new Date(Date.UTC(2027, month, day)).toISOString().slice(0, 10).replace(/-/g, "");
}

function fold(line: string) {
  let part = "";
  let bytes = 0;
  const parts = [];
  for (const ch of line) {
    const width = utf8.encode(ch).length;
    if (bytes + width > 75) {
      parts.push(part);
      part = " ";
      bytes = 1;
    }
    part += ch;
    bytes += width;
  }
  return [...parts, part].join("\r\n");
}

export function GET() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Liberty Baptist Church Sarasota//2027 Church Calendar//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Liberty Baptist Church — 2027",
    "X-WR-TIMEZONE:America/New_York",
  ];
  const timestamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  upcomingChurchCalendar2027().forEach(({ events }, month) => {
    for (const { day, title, detail, registrationUrl, eventUrl, startUtc, location } of events) {
      const [first, last = first] = day.split(/[–-]/).map(Number);
      const name = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const description = [
        detail,
        registrationUrl && "Registration information: " + registrationUrl,
        eventUrl && "Facebook event: " + eventUrl,
        "Check the church Events page for current times and details.",
      ].filter(Boolean).join("\n");
      lines.push(
        "BEGIN:VEVENT",
        "UID:2027-" + (month + 1) + "-" + first + "-" + name + "@lbcsarasota.com",
        "DTSTAMP:" + timestamp,
        ...(startUtc ? ["DTSTART:" + startUtc] : [
          "DTSTART;VALUE=DATE:" + date(month, first),
          "DTEND;VALUE=DATE:" + date(month, last + 1),
        ]),
        ...(location ? ["LOCATION:" + text(location)] : []),
        "SUMMARY:" + text(title),
        "DESCRIPTION:" + text(description),
        "TRANSP:TRANSPARENT",
        "URL:" + (registrationUrl || calendarUrl),
        "END:VEVENT",
      );
    }
  });
  lines.push("END:VCALENDAR");
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
