export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Select Start Gaming',
    description: "Antigua's Ultimate Gaming & Tech Destination. Premium Gaming PCs, latest consoles, pro repairs, and epic tournaments.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://selectstartgaming.com',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Select Start Gaming',
    description: "Antigua's premier gaming and electronics store. Gaming PCs, consoles, repairs, Starlink rentals, and tournaments.",
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'AG',
      addressLocality: 'Antigua',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
