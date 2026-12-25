import type { Metadata } from "next";

export const metadata: Metadata = {title:"Website Analytics Privacy Notice",description:"Learn how optional website analytics work and manage your privacy choices.",alternates:{canonical:"/privacy-policy"}};

export default function PrivacyPolicy(){return <main className="max-w-3xl mx-auto px-6 py-20">
  <a href="/" className="underline">Return to the website</a><h1 className="font-serif text-4xl font-semibold mt-8 mb-6">Website Analytics Privacy Notice</h1>
  <p className="mb-4">Liberty Baptist Church uses optional Google Analytics to understand how visitors use public information pages and improve the website. Analytics is off until you choose to allow it.</p>
  <h2 className="text-2xl font-semibold mt-8 mb-3">What is measured</h2><p className="mb-4">When allowed, Google Analytics measures visits, page views, broad device and geographic information, and how visitors arrive at our website. Google may use cookies or similar identifiers to produce aggregate website reports. We do not enable advertising personalization, form interaction tracking, or tracking of private or sensitive pages through this analytics integration.</p>
  <h2 className="text-2xl font-semibold mt-8 mb-3">Your choices</h2><p className="mb-4">You can decline analytics without affecting access to our website. Use the Analytics settings button on a public information page to change your preference. See <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a> for further details.</p>
  <h2 className="text-2xl font-semibold mt-8 mb-3">Contact</h2><p>Questions about website analytics may be directed to <a className="underline" href="mailto:office@lbcsarasota.com">office@lbcsarasota.com</a>.</p>
  </main>}
