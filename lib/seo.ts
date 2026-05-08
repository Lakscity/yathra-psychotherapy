import type { Metadata } from "next";

export const SITE = {
  name: "Yathra Psychotherapy",
  shortName: "Yathra",
  description:
    "Culturally responsive, trauma-informed virtual psychotherapy across Ontario with Vaveena Somaskantharajah, Registered Psychotherapist (Qualifying), CRPO.",
  url: "https://yathrapsychotherapy.ca",
  locale: "en_CA",
  themeColor: "#F7F2EA",
  bookingUrl: "https://yathrapsychotherapy.janeapp.com",
  practitioner: {
    name: "Vaveena Somaskantharajah",
    jobTitle: "Registered Psychotherapist (Qualifying)",
    credential: "CRPO Ontario",
    languages: ["English", "Tamil"],
  },
} as const;

type BuildMetadataInput = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description = SITE.description,
  path = "/",
  image,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const url = new URL(path, SITE.url).toString();
  const ogImage = image ?? `${SITE.url}/og.png`;

  return {
    metadataBase: new URL(SITE.url),
    title: {
      absolute: title,
      template: `%s — ${SITE.shortName}`,
    },
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url,
      locale: SITE.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
