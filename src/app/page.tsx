import NaksExperience from "@/components/NaksExperience";

const siteUrl = "https://naksservices.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": `${siteUrl}/#business`,
      name: "NAKS Property Services",
      url: siteUrl,
      image: `${siteUrl}/naks/logo.jpg`,
      description:
        "Premium exterior property services, holiday lighting, window care, window tinting, privacy glass tinting, gutter care, and exterior cleaning across East Texas.",
      slogan: "Elevating Exceptional Properties.",
      areaServed: [
        "Tyler TX",
        "Longview TX",
        "Lindale TX",
        "Whitehouse TX",
        "Bullard TX",
        "Jacksonville TX",
        "East Texas",
      ],
      priceRange: "$$$",
      telephone: "+1-903-530-7240",
      knowsAbout: [
        "Luxury holiday lighting",
        "Exterior property care",
        "Window care",
        "Window tinting",
        "Privacy glass tinting",
        "Gutter services",
        "Pressure washing",
        "Outdoor surface cleaning",
        "Commercial exterior maintenance",
      ],
      sameAs: [],
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#holiday-lighting`,
      name: "Luxury Holiday Lighting",
      provider: { "@id": `${siteUrl}/#business` },
      serviceType: "Holiday lighting design, installation, maintenance, removal, and storage",
      areaServed: "East Texas",
      description:
        "White-glove holiday lighting for estates, luxury homes, commercial displays, HOA entrances, and municipal projects.",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#window-care`,
      name: "Luxury Glass Care",
      provider: { "@id": `${siteUrl}/#business` },
      serviceType: "Interior and exterior window cleaning, hard water removal, skylights, and scheduled glass care",
      areaServed: "East Texas",
      description:
        "Interior, exterior, and exterior-only window cleaning programs for homes, multi-story properties, storefronts, and scheduled maintenance customers.",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#window-tinting`,
      name: "Window Tinting and Privacy Glass Tinting",
      provider: { "@id": `${siteUrl}/#business` },
      serviceType: "Residential and commercial window tinting, privacy glass tinting, glare reduction, heat control, and decorative privacy film",
      areaServed: "East Texas",
      description:
        "Privacy glass tinting and window film services for homes, storefronts, offices, and commercial properties.",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#exterior-cleaning`,
      name: "Exterior Cleaning and Pressure Washing",
      provider: { "@id": `${siteUrl}/#business` },
      serviceType: "Pressure washing, outdoor surface cleaning, patio cleaning, walkway cleaning, and exterior maintenance",
      areaServed: "East Texas",
      description:
        "Before-and-after exterior surface cleaning programs for patios, porches, walkways, driveways, and residential outdoor spaces.",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Does NAKS provide complete holiday lighting service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. NAKS handles design consultation, installation, in-season maintenance, professional removal, and organized storage.",
          },
        },
        {
          "@type": "Question",
          name: "What types of properties does NAKS serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NAKS serves luxury homes, residential estates, office buildings, retail centers, churches, HOAs, medical facilities, industrial campuses, and municipal properties.",
          },
        },
        {
          "@type": "Question",
          name: "Does NAKS offer window tinting and privacy glass tinting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. NAKS offers window tinting and privacy glass tinting for residential and commercial properties, including privacy, comfort, glare reduction, and decorative glass film solutions.",
          },
        },
        {
          "@type": "Question",
          name: "Does NAKS offer scheduled exterior maintenance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. NAKS supports seasonal and recurring care programs for window cleaning, window tinting support, gutter services, pressure washing, outdoor surface cleaning, and exterior property maintenance.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumbs`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NaksExperience />
    </>
  );
}
