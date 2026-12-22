// The business's structured data, in one place. Only facts shown on the site belong here.
// Still to add once the shop sends them: Facebook / Instagram URLs in sameAs.

// The shop's Google Business Profile (stable "cid" form of the link the owner shared).
export const GOOGLE_PROFILE_URL = 'https://www.google.com/maps?cid=12950653242043886395'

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
  geo: { '@type': 'GeoCoordinates', latitude: 53.5347747, longitude: -113.3254241 },
  hasMap: GOOGLE_PROFILE_URL,
  sameAs: [GOOGLE_PROFILE_URL],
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
