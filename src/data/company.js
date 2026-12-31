// Single source of truth for business details used in pages, metadata and schema.
// Keep name, address and phone identical to Google Business Profile and directory listings.
export const SITE_URL = 'https://www.rameshsalt.com';

export const company = {
  name: 'Ramesh Salt',
  founded: '1998',
  phone: '+91-9500117144',
  phoneDisplay: '+91 95001 17144',
  whatsapp: '919500117144',
  email: 'rameshsalttrader@gmail.com',
  street: 'A25, Sami Nager, Mullakadu',
  city: 'Thoothukudi',
  region: 'Tamil Nadu',
  postalCode: '628005',
  country: 'IN',
  profiles: ['https://www.indiamart.com/ramesh-salt/'],
  mapUrl: 'https://maps.app.goo.gl/ZDdXmYCmCGZqhjKPA',
};

export const fullAddress = `${company.street}, ${company.city}, ${company.region} ${company.postalCode}, India`;
