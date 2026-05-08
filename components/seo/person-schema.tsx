import { SITE } from "@/lib/seo";

export function PersonSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}#practitioner`,
    name: SITE.practitioner.name,
    jobTitle: SITE.practitioner.jobTitle,
    knowsLanguage: SITE.practitioner.languages,
    worksFor: { "@id": `${SITE.url}#business` },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: "Registered Psychotherapist (Qualifying)",
      recognizedBy: {
        "@type": "Organization",
        name: "College of Registered Psychotherapists of Ontario",
        alternateName: "CRPO",
      },
    },
    knowsAbout: [
      "Anxiety",
      "Burnout",
      "ADHD",
      "Identity",
      "Acculturation",
      "Intergenerational trauma",
      "Trauma-informed care",
      "Anti-oppressive practice",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
