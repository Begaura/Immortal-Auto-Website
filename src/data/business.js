// The business's structured data, in one place. Only facts shown on the site belong here.
// Still to add once the shop confirms them: geo (latitude/longitude),
// hasMap (Google Business Profile link) and sameAs (Google profile, Facebook, Instagram).

export const BUSINESS_ID = 'https://immortalauto.com/#business'

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': BUSINESS_ID,
  name: 'Immortal Automotive Performance Inc.',
  url: 'https://immortalauto.com',
  logo: 'https://immortalauto.com/logo.png',
  image: 'https://immortalauto.com/burnout-truck.webp',
  telephone: '+1-780-504-7505',
  email: 'info@immortalauto.com',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '114 Sioux Rd',
    addressLocality: 'Sherwood Park',
    addressRegion: 'AB',
    postalCode: 'T8A 3X5',
    addressCountry: 'CA',
  },
  areaServed: ['Sherwood Park, AB', 'Edmonton, AB'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Immortal Automotive Performance Inc.',
  url: 'https://immortalauto.com',
  publisher: { '@id': BUSINESS_ID },
}
