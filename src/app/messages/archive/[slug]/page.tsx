import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { archiveOrigin, sermonArchive, sermonDate, sermonHref, sermonThumbnail } from "@/lib/sermon-archive";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sermonArchive.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const message = sermonArchive.find(s => s.slug === slug);
  if (!message) return {};
  const url = archiveOrigin + sermonHref(message);
  const description = message.description + " Watch this Bible sermon from Liberty Baptist Church in Sarasota, FL, near Bradenton.";
  return {
    title: message.title + " | " + message.speaker + " | " + message.scripture,
    description,
    alternates: { canonical: url },
    openGraph: { title: message.title, description, url, type: "article", images: [{ url: sermonThumbnail(message), alt: message.title }] },
    twitter: { card: "summary_large_image", title: message.title, description, images: [sermonThumbnail(message)] },
  };
}

function timeLabel(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return minutes + ":" + String(seconds % 60).padStart(2, "0");
}

export default async function SermonPage({ params }: Props) {
  const { slug } = await params;
  const s = sermonArchive.find(s => s.slug === slug);
  if (!s) notFound();
  const url = archiveOrigin + sermonHref(s);
  const watch = "https://www.youtube.com/watch?v=" + s.videoId;
  const embedUrl = "https://www.youtube-nocookie.com/embed/" + s.videoId;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: s.title, description: s.description, mainEntityOfPage: url, author: { "@type": "Person", name: s.speaker }, publisher: { "@type": "Organization", name: "Liberty Baptist Church", url: archiveOrigin }, about: s.scripture, image: sermonThumbnail(s) },
      ...(s.videoPublishedDate ? [{ "@type": "VideoObject", name: s.title, description: s.description, thumbnailUrl: [sermonThumbnail(s)], uploadDate: s.videoPublishedDate, duration: s.duration, embedUrl, url, publisher: { "@type": "Organization", name: "Liberty Baptist Church", url: archiveOrigin } }] : []),
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: archiveOrigin },
        { "@type": "ListItem", position: 2, name: "Sermon Archive", item: archiveOrigin + "/messages/archive" },
        { "@type": "ListItem", position: 3, name: s.title, item: url }
      ] }
    ]
  };
  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <header className="pt-32 pb-12 md:pt-36 md:pb-16 bg-brown-deep text-white">
          <div className="max-w-5xl mx-auto px-6">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-8">
              <Link className="hover:underline" href="/messages">Sermons &amp; Livestream</Link>
              <span aria-hidden="true"> / </span>
              <Link className="hover:underline" href="/messages/archive">Sermon Archive</Link>
            </nav>
            <p className="text-xs uppercase font-bold tracking-[0.22em] text-gold-light mb-3">Liberty Baptist Church · Sarasota, Florida</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-4xl">{s.title}</h1>
            <dl className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-6 border-t border-white/20 pt-5">
              <div><dt className="text-xs font-bold tracking-widest uppercase text-gold-light">Speaker</dt><dd className="mt-1 text-lg font-semibold">{s.speaker}</dd><dd className="text-sm text-white/70">{s.speakerRole}</dd></div>
              <div><dt className="text-xs font-bold tracking-widest uppercase text-gold-light">Scripture</dt><dd className="mt-1 text-lg font-semibold">{s.scripture} (KJV)</dd></div>
              <div><dt className="text-xs font-bold tracking-widest uppercase text-gold-light">Date preached</dt><dd className="mt-1 text-lg font-semibold"><time dateTime={s.date}>{sermonDate(s.date)}</time></dd></div>
            </dl>
          </div>
        </header>
        <article className="max-w-5xl mx-auto px-6 py-10 md:py-14">
          <section aria-label="Watch the sermon">
            <div className="aspect-video bg-brown-deep rounded-2xl shadow-lg overflow-hidden">
              <iframe title={"Watch: " + s.title} src={embedUrl + "?start=" + s.sermonStart + "&rel=0"} className="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-sm text-text-body">
              <span>Player starts at the message ({timeLabel(s.sermonStart)}).</span>
              <a className="font-bold text-gold-dark underline underline-offset-4" href={watch} target="_blank" rel="noopener noreferrer">Watch the full service on YouTube ↗</a>
            </div>
          </section>
          <section className="mt-12 max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-text-dark mb-4">About this message</h2>
            <p className="text-lg leading-relaxed text-text-body">{s.description}</p>
            {s.scriptureQuote && <blockquote className="mt-7 border-l-4 border-gold px-6 py-5 bg-warm-white rounded-r-xl text-text-dark">
              <p className="font-serif text-2xl leading-relaxed">“{s.scriptureQuote}”</p>
              <cite className="not-italic text-sm font-bold mt-3 block text-gold-dark">{s.scripture} · King James Version</cite>
            </blockquote>}
          </section>
          <section className="mt-12">
            <h2 className="font-serif text-3xl font-bold text-text-dark mb-6">Sermon outline</h2>
            <ol className="space-y-4">
              {s.points.map((point, i) => <li key={point.heading} className="grid grid-cols-[2.5rem_1fr] gap-4 rounded-xl border border-cream-dark bg-warm-white p-5 md:p-7">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-brown-deep text-white font-bold">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-text-dark">{point.heading}</h3>
                  <p className="mt-1 text-sm font-bold text-gold-dark">{point.scripture}</p>
                  <p className="mt-3 text-text-body leading-relaxed">{point.explanation}</p>
                  <a href={watch + "&t=" + point.startSeconds + "s"} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm font-semibold text-gold-dark underline underline-offset-4">Watch this point at {timeLabel(point.startSeconds)} ↗</a>
                </div>
              </li>)}
            </ol>
          </section>
          <section className="mt-10 flex flex-wrap gap-2" aria-label="Sermon topics and Scripture">
            {[s.scripture, s.speaker, ...s.topics].map(topic => <Link key={topic} href={"/messages/archive?q=" + encodeURIComponent(topic)} className="px-4 py-2 rounded-full bg-warm-white border border-cream-dark text-sm font-semibold text-brown hover:border-gold">{topic}</Link>)}
          </section>
          <aside className="mt-12 bg-brown-deep rounded-2xl text-white p-7 md:p-10">
            <p className="text-xs uppercase tracking-widest font-bold text-gold-light mb-2">You’re welcome here</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Looking for a Bible-preaching church near Sarasota or Bradenton?</h2>
            <p className="mt-4 leading-relaxed text-white/85">Join us at Liberty Baptist Church, 4249 Bahia Vista Street, Sarasota, FL. Come worship with us Sunday at 10 AM or Wednesday at 7 PM.</p>
            <Link href="/plan-your-visit" className="inline-block mt-5 rounded-full px-6 py-3 bg-gold text-brown-deep font-bold">Plan Your Visit</Link>
          </aside>
          <Link href="/messages/archive" className="inline-block mt-8 font-bold text-brown-light underline underline-offset-4">← Back to the sermon archive</Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
