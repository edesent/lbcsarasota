// Curated sermon records. Dates are service dates, not replay upload dates.
// Only add a record after confirming the sermon metadata and outline from the recording.
export interface SermonPoint {
  heading: string;
  scripture: string;
  explanation: string;
  startSeconds: number;
}
export interface ArchivedSermon {
  slug: string;
  videoId: string;
  title: string;
  speaker: string;
  speakerRole: string;
  scripture: string;
  scriptureBook: string;
  scriptureQuote?: string;
  date: string;
  videoPublishedDate?: string;
  duration?: string;
  sermonStart: number;
  description: string;
  points: SermonPoint[];
  topics: string[];
}

export const sermonArchive: ArchivedSermon[] = [
  {
    slug: "how-to-have-a-happy-new-year-december-27-2026",
    videoId: "qXoFWFHZmYA",
    title: "How to Have a Happy New Year",
    speaker: "Dr. Gary Jackson",
    speakerRole: "Pastor Emeritus",
    scripture: "Psalm 118:24",
    scriptureBook: "Psalms",
    scriptureQuote: "This is the day which the LORD hath made; we will rejoice and be glad in it.",
    date: "2026-12-27",
    videoPublishedDate: "2026-12-28",
    duration: "PT1H20M59S",
    sermonStart: 1889,
    description: "What does the Bible teach about having a happy new year? Preaching from Psalm 118:24, Pastor Emeritus Dr. Gary Jackson explains why a joyful year begins today, depends on trusting the Lord, and grows through choosing to rejoice and be glad. He closes with an invitation to trust Christ as Savior and make a daily commitment to the Lord.",
    points: [
      {
        heading: "A happy new year is dependent upon a day.",
        scripture: "Psalm 118:24; Proverbs 27:1",
        explanation: "Begin today instead of waiting for January 1 or tomorrow. Since another day is not promised, make the most of the day God has given you.",
        startSeconds: 2153,
      },
      {
        heading: "A happy new year is dependent upon the Lord.",
        scripture: "Psalm 118:24; Ephesians 5:17",
        explanation: "God is in control and knows what lies ahead. Find His will for your life, trust Him, and do not quit when circumstances are difficult.",
        startSeconds: 3185,
      },
      {
        heading: "A happy new year is dependent upon rejoicing and gladness.",
        scripture: "Psalm 118:24; Proverbs 23:7",
        explanation: "Choose to thank God for each day and rejoice in it rather than beginning the morning worried about what may happen.",
        startSeconds: 4042,
      },
    ],
    topics: ["New Year", "Joy", "Trusting God", "God’s will", "Christian living"],
  },
];

export const archiveOrigin = "https://www.lbcsarasota.com";
export function sermonHref(s: ArchivedSermon) {
  return "/messages/archive/" + s.slug;
}
export function sermonDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(date + "T12:00:00Z"));
}
export function sermonThumbnail(s: ArchivedSermon) {
  return "https://i.ytimg.com/vi/" + s.videoId + "/hqdefault.jpg";
}
