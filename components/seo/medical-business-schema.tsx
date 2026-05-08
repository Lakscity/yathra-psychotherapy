import { SITE } from "@/lib/seo";

export function MedicalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE.url}#business`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    image: `${SITE.url}/og.png`,
    medicalSpecialty: "Psychiatric",
    priceRange: "$$",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Ontario",
      containedInPlace: {
        "@type": "Country",
        name: "Canada",
      },
    },
    availableService: {
      "@type": "MedicalTherapy",
      name: "Virtual psychotherapy",
      serviceType: "Psychotherapy",
    },
    provider: { "@id": `${SITE.url}#practitioner` },
    knowsLanguage: SITE.practitioner.languages,
    sameAs: [SITE.bookingUrl],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
