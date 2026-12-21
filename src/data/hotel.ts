// Single source of truth for business information. Edit here, not in components.
export const hotel = {
  name: 'Hotel Sagayam Inn',
  tagline: 'Stay Royal',
  category: 'Cottage & Luxury Rooms',
  address: {
    lines: ['No. 48-B, Ariya Nattu Street', 'Near Seashore', 'Vailankanni – 611111', 'Tamil Nadu, India.'],
    oneLine: 'No. 48-B, Ariya Nattu Street, Near Seashore, Vailankanni – 611111, Tamil Nadu, India.',
  },
  phones: [
    { display: '+91 93454 76717', tel: '+919345476717' },
    { display: '+91 86673 84131', tel: '+918667384131' },
  ],
  // WhatsApp availability is NOT yet confirmed by the client.
  // Set enabled:false to fall back to phone-only enquiries across the site.
  whatsapp: { enabled: true, number: '919345476717' },
  map: {
    // Only set embedUrl once the exact hotel pin is verified on Google Maps.
    embedUrl: null as string | null, // set below from the address query (search-based embed, no coordinates invented)
    query: 'Hotel Sagayam Inn, No. 48-B, Ariya Nattu Street, Near Seashore, Vailankanni 611111, Tamil Nadu, India',
  },
  social: [] as { label: string; href: string }[], // none confirmed
  reviews: [] as { name: string; text: string; source?: string }[], // none approved: testimonial block stays hidden
  // Amenities stay hidden until the client confirms each one.
  showAmenities: false,
  amenities: [
    { id: 'ac', confirmed: false },
    { id: 'wifi', confirmed: false },
    { id: 'parking', confirmed: false },
    { id: 'hotwater', confirmed: false },
    { id: 'roomservice', confirmed: false },
    { id: 'tv', confirmed: false },
    { id: 'housekeeping', confirmed: false },
    { id: 'power', confirmed: false },
  ],
  // Shows the discreet "Illustrative images" note. Keep true until every photo is confirmed.
  imagesAreIllustrative: true,
}

hotel.map.embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(hotel.map.query)}&output=embed`

export const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const hotelDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hotel.map.query)}`
export const hotelMapSearch = mapsSearch(hotel.map.query)
