import { company } from "./company";

export const SITE = company.website;
export const abs = (path = "/") => new URL(path, SITE).toString();

/** Markets the business serves — used in titles, schema `areaServed` and copy. */
export const markets = ["India", "United Arab Emirates"] as const;

const postal = (lines: readonly string[], locality: string, region: string, code: string) => ({
  "@type": "PostalAddress",
  streetAddress: lines[0],
  addressLocality: locality,
  addressRegion: region,
  postalCode: code,
  addressCountry: "IN",
});

export const registeredAddress = postal(company.registeredAddressLines, "Jaipur", "Rajasthan", "302034");
export const factoryAddress = { ...postal(company.addressLines, "Reengus", "Rajasthan", "332404"), streetAddress: `${company.addressLines[0]}, District Sikar` };

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: company.legalName,
  alternateName: ["SOSICO", "SOSICO Sports Flooring", "SOSICO India"],
  url: SITE,
  logo: abs("/sosico-logo.png"),
  email: company.email,
  telephone: company.phone,
  address: registeredAddress,
  description:
    "Manufacturer and exporter of sports flooring systems — acrylic tennis, pickleball and basketball court coatings, polyurethane running tracks, indoor PU sports floors and EPDM / SBR rubber granules — serving India and the UAE.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "City", name: "Dubai" },
  ],
  knowsAbout: [
    "Sports flooring",
    "Pickleball court construction",
    "Tennis court surfacing",
    "Basketball court flooring",
    "Synthetic running track",
    "Indoor PU sports flooring",
    "EPDM rubber flooring",
    "Acrylic court coating",
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: company.phone, contactType: "sales", areaServed: ["IN"], availableLanguage: ["en", "hi"] },
    { "@type": "ContactPoint", telephone: company.whatsapp, contactType: "sales", areaServed: ["AE"], availableLanguage: ["en", "hi"] },
  ],
};

export const factoryLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#factory`,
  name: `${company.legalName} — Factory`,
  parentOrganization: { "@id": `${SITE}/#organization` },
  url: SITE,
  image: abs("/images/factory.jpg"),
  telephone: company.phone,
  email: company.email,
  address: factoryAddress,
  areaServed: ["India", "United Arab Emirates"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "SOSICO Sports Flooring",
  publisher: { "@id": `${SITE}/#organization` },
  inLanguage: "en",
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export type Faq = { q: string; a: string };

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceLd = (o: { name: string; description: string; path: string; serviceType: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: o.name,
  serviceType: o.serviceType,
  description: o.description,
  url: abs(o.path),
  provider: { "@id": `${SITE}/#organization` },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
});
