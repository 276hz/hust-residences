import {
  PROJECT_NAME,
  PROJECT_SHORT_NAME,
  LOCATION,
  SITE_URL,
  HOTLINE,
  EMAIL,
  META_DESCRIPTION,
  FAQS,
} from "@/constants/site";

export function JsonLd() {
  const apartmentComplexSchema = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: PROJECT_NAME,
    alternateName: PROJECT_SHORT_NAME,
    description: META_DESCRIPTION,
    url: SITE_URL,
    telephone: HOTLINE,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: LOCATION,
      addressCountry: "VN",
    },
    numberOfAccommodationUnits: {
      "@type": "QuantitativeValue",
      value: "500+",
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: PROJECT_SHORT_NAME,
    image: `${SITE_URL}/images/og-cover.jpg`,
    url: SITE_URL,
    telephone: HOTLINE,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: LOCATION,
      addressCountry: "VN",
    },
    priceRange: "$$$",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: SITE_URL,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const schemas = [apartmentComplexSchema, localBusinessSchema, breadcrumbSchema, faqSchema];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
