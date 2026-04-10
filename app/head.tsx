export default function Head() {
  const legalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Cabinet Krief",
    description:
      "Avocat en droit pénal à Paris. Intervention en urgence : garde à vue, comparution immédiate, convocation police.",
    url: "https://www.cabinet-krief.fr",
    telephone: "+33652424378",
    email: "acher.krief@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "48 rue du Général Foy",
      addressLocality: "Paris",
      postalCode: "75008",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.8796,
      longitude: 2.3152,
    },
    areaServed: ["Paris", "Île-de-France"],
    priceRange: "Sur devis",
    openingHours: "Mo-Fr 09:00-19:00",
  };

  return (
    <>
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://www.cabinet-krief.fr" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd) }}
      />
    </>
  );
}
