"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { type ArchivedSermon, sermonDate, sermonHref, sermonThumbnail } from "@/lib/sermon-archive";

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const unique = (values: string[]) => [...new Set(values)].sort();
const selectClass = "block w-full rounded-lg border border-cream-dark bg-white px-3 py-3 text-text-dark focus-visible:outline-2 focus-visible:outline-gold";

function rank(sermon: ArchivedSermon, query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const fields = [
    [normalize(sermon.title), 1000],
    [normalize(sermon.speaker + " " + sermon.speakerRole), 100],
    [normalize(sermon.scripture + " " + sermon.scriptureBook + " " + sermon.points.map(p => p.scripture).join(" ")), 10],
    [normalize(sermon.date + " " + sermonDate(sermon.date)), 2],
    [normalize(sermon.topics.join(" ") + " " + sermon.description + " " + sermon.points.map(p => p.heading + " " + p.explanation).join(" ")), 1],
  ] as const;
  if (!words.length) return 0;
  let score = 0;
  for (const word of words) {
    const match = fields.find(([field]) => field.includes(word));
    if (!match) return -1;
    score += match[1];
  }
  return score;
}

export default function SermonArchiveSearch({ sermons, initialQuery = "" }: { sermons: ArchivedSermon[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [speaker, setSpeaker] = useState("");
  const [book, setBook] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("relevance");
  const [limit, setLimit] = useState(24);
  const results = useMemo(() => sermons
    .filter(s => (!speaker || s.speaker === speaker) && (!book || s.scriptureBook === book) && (!year || s.date.startsWith(year)))
    .map(s => ({ s, score: rank(s, query) }))
    .filter(({ score }) => score >= 0)
    .sort((a,b) => sort === "oldest" ? a.s.date.localeCompare(b.s.date) :
      (sort === "relevance" ? b.score - a.score : 0) || b.s.date.localeCompare(a.s.date))
    .map(({ s }) => s), [sermons, query, speaker, book, year, sort]);

  const clear = () => { setQuery(""); setSpeaker(""); setBook(""); setYear(""); setSort("relevance"); setLimit(24); };

  return <div className="space-y-7">
    <div className="rounded-2xl border border-cream-dark bg-warm-white p-5 md:p-7 shadow-sm">
      <label htmlFor="sermon-search" className="block font-bold text-text-dark mb-2">Search sermons</label>
      <input type="search" id="sermon-search" value={query} onChange={e => {setQuery(e.target.value); setLimit(24);}} placeholder="Try a title, speaker, Psalm 118:24, or date…" className={selectClass + " text-base"} />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-bold text-text-dark">Speaker<select className={"mt-1 " + selectClass} value={speaker} onChange={e => {setSpeaker(e.target.value); setLimit(24);}}><option value="">All speakers</option>{unique(sermons.map(s => s.speaker)).map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm font-bold text-text-dark">Bible book<select className={"mt-1 " + selectClass} value={book} onChange={e => {setBook(e.target.value); setLimit(24);}}><option value="">All books</option>{unique(sermons.map(s => s.scriptureBook)).map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm font-bold text-text-dark">Year<select className={"mt-1 " + selectClass} value={year} onChange={e => {setYear(e.target.value); setLimit(24);}}><option value="">All years</option>{unique(sermons.map(s => s.date.slice(0,4))).reverse().map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="text-sm font-bold text-text-dark">Sort by<select className={"mt-1 " + selectClass} value={sort} onChange={e => setSort(e.target.value)}><option value="relevance">Best match</option><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
      </div>
      <button type="button" onClick={clear} className="mt-4 text-sm font-bold text-brown-light underline underline-offset-4">Clear search and filters</button>
    </div>
    <p role="status" aria-live="polite" className="text-sm font-semibold text-text-body">{results.length} {results.length === 1 ? "sermon" : "sermons"} found</p>
    {results.length === 0 && <div className="rounded-xl bg-warm-white border border-cream-dark p-8 text-center"><p className="font-serif text-xl font-bold text-text-dark">No matching sermons</p><p className="mt-2 text-text-body">Try a shorter search or clear the filters. More past messages are being added to the archive.</p><button className="mt-4 font-bold underline text-brown-light" onClick={clear}>Show all sermons</button></div>}
    <div className="grid gap-5">
      {results.slice(0,limit).map(s => <article key={s.slug} className="grid sm:grid-cols-[minmax(0,260px)_1fr] overflow-hidden rounded-xl border border-cream-dark bg-warm-white shadow-sm">
        <Link href={sermonHref(s)} className="relative block aspect-video sm:aspect-auto sm:min-h-44 bg-brown-deep">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sermonThumbnail(s)} alt="" loading="lazy" className="w-full h-full object-cover absolute inset-0"/>
          <span className="absolute bottom-3 right-3 rounded-full bg-gold text-brown-deep w-10 h-10 flex items-center justify-center" aria-hidden="true">▶</span>
          <span className="sr-only">Watch {s.title}</span>
        </Link>
        <div className="p-5 md:p-6">
          <h2 className="font-serif text-2xl font-bold text-text-dark leading-snug"><Link href={sermonHref(s)} className="hover:underline underline-offset-4">{s.title}</Link></h2>
          <p className="mt-2 text-text-dark font-semibold">{s.speaker} <span className="text-text-body font-normal">· {s.speakerRole}</span></p>
          <p className="mt-1 text-sm font-bold text-gold-dark">{s.scripture} <span className="font-normal text-text-body"> · {sermonDate(s.date)}</span></p>
          <p className="mt-3 line-clamp-2 text-text-body leading-relaxed">{s.description}</p>
          <Link href={sermonHref(s)} className="inline-block mt-3 text-sm font-bold text-brown-light underline underline-offset-4">Watch &amp; read the outline →</Link>
        </div>
      </article>)}
    </div>
    {results.length > limit && <button type="button" onClick={() => setLimit(n => n + 24)} className="rounded-full bg-brown-deep text-white font-bold px-6 py-3">Show more sermons</button>}
  </div>;
}
