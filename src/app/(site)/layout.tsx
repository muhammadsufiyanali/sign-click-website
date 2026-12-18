import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { getSettings } from "@/lib/settings";
import { getServices } from "@/lib/data";
import { SITE_URL } from "@/lib/utils";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  const sameAs = [s.facebook, s.instagram, s.linkedin, s.tiktok, s.youtube].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: s.siteName,
    description: s.seoDescription,
    url: SITE_URL,
    logo: s.logo.startsWith("http") ? s.logo : `${SITE_URL}${s.logo}`,
    image: s.ogImage.startsWith("http") ? s.ogImage : `${SITE_URL}${s.ogImage}`,
    telephone: s.phone,
    email: s.email,
    address: { "@type": "PostalAddress", streetAddress: s.officeAddress, addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
    areaServed: "Pakistan",
    openingHours: "Mo-Sa 10:00-19:00",
    sameAs,
    makesOffer: services.map((sv) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: sv.title, url: `${SITE_URL}/services/${sv.slug}` } })),
  };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header logo={s.logo} siteName={s.siteName} phone={s.phone} email={s.email} hours={s.businessHours} announcement={s.announcement} />
      <main id="main">{children}</main>
      <Footer s={s} services={services.map(({ slug, title }) => ({ slug, title }))} />
      {s.showWhatsapp !== "false" && <WhatsAppButton number={s.whatsapp} message={s.whatsappMessage} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
