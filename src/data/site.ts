/** Church details used across the site (header, footer, search-engine data). */
export const SITE = {
  name: 'Covenant Community Church',
  fullName: 'Covenant Community Church of Snow Creek',
  title: 'Covenant Community Church | Snow Creek',
  description:
    'Covenant Community Church of Snow Creek in Martinsville, Virginia. Join us Sundays at 10:30am at 19 Fairlane Rd.',
  url: 'https://covenantofsnowcreek.com',
  serviceTime: 'Sundays at 10:30am',
  /** Pastor Tony's first day at the church; the "years serving" count in his bio goes up every August 20. */
  pastorStartDate: '2018-08-20',
  address: {
    street: '19 Fairlane Rd',
    city: 'Martinsville',
    region: 'VA',
    postalCode: '24112',
    country: 'US',
  },
  phone: { display: '(330) 685-0989', href: 'tel:+13306850989' },
  email: 'info@covenantofsnowcreek.com',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=19+Fairlane+Rd,+Martinsville,+VA+24112',
  social: {
    facebook: 'https://www.facebook.com/CovenantCommunityChurch1/',
    spotifyShow: 'https://open.spotify.com/show/7BqnlkGj61lLLvIkW3tttS',
    spotifyPlaylist: 'https://open.spotify.com/playlist/0s4Nl4q3hJTUghGFN0Mj5z',
  },
} as const;

/** In-page sections, shared by the header and the footer. */
export const NAV_LINKS = [
  { label: 'Sermons', href: '#sermons' },
  { label: 'Location', href: '#location' },
  { label: 'About', href: '#about' },
  { label: 'Beliefs', href: '#beliefs' },
] as const;
