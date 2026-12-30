import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SermonArchiveSearch from "@/components/SermonArchiveSearch";
import { archiveOrigin, sermonArchive } from "@/lib/sermon-archive";

export const metadata: Metadata = {
  title: "Search Sermons & Bible Messages in Sarasota, FL",
  description: "Find Bible preaching from Liberty Baptist Church in Sarasota, near Bradenton. Search sermons by title, speaker, Scripture passage and date, and watch with sermon outlines.",
  alternates: { canonical: archiveOrigin + "/messages/archive" },
  openGraph: {
    title: "Sermon Archive | Liberty Baptist Church Sarasota",
    description: "Search Bible messages by title, speaker, Scripture and date.",
    url: archiveOrigin + "/messages/archive",
    type: "website",
  }
};

export default async function ArchivePage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  return <>
    <Navbar />
    <main className="bg-cream">
      <header className="pt-32 md:pt-36 pb-12 bg-brown-deep text-white">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.22em] font-bold text-gold-light mb-3">Liberty Baptist Church · Sarasota, Florida</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold">Sermon <em className="text-gold-light">Archive</em></h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 leading-relaxed">Explore biblical preaching from our church in Sarasota. Find a message by title, speaker, Scripture or date, then watch the sermon and study its outline.</p>
          <Link href="/messages" className="inline-block mt-5 text-sm font-bold text-gold-light underline underline-offset-4">← Watch live or browse recent services</Link>
        </div>
      </header>
      <section className="max-w-5xl mx-auto px-6 py-10 md:py-14">
        <SermonArchiveSearch key={typeof q === "string" ? q : ""} sermons={sermonArchive} initialQuery={typeof q === "string" ? q : ""} />
        <div className="mt-10 rounded-xl border border-cream-dark bg-warm-white p-5 text-text-body leading-relaxed">
          <p><strong>Looking for an older message?</strong> We’re building our complete archive. Our past livestreams are also available on <a className="font-semibold underline text-brown-light" href="https://www.youtube.com/@libertybaptistchurchsaraso3117" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>
        </div>
        <div className="mt-10 bg-brown-deep text-white rounded-2xl p-7 md:p-10">
          <h2 className="font-serif text-3xl font-bold">Visit Liberty Baptist Church in Sarasota</h2>
          <p className="mt-3 text-white/85 leading-relaxed">If you’re looking for a church in Sarasota or the Bradenton area with biblical preaching, we’d love to meet you. Sunday worship begins at 10 AM at 4249 Bahia Vista Street, Sarasota.</p>
          <Link href="/plan-your-visit" className="inline-block mt-5 px-6 py-3 rounded-full bg-gold font-bold text-brown-deep">Plan Your Visit</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
