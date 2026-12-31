import { company, fullAddress } from './company.js';

// Shown on the Thoothukudi page and mirrored in its FAQ schema.
export const thoothukudiFaqs = [
  {
    q: 'Which company manufactures salt in Thoothukudi?',
    a: `Ramesh Salt is a salt manufacturer and exporter based in Mullakadu, Thoothukudi (Tuticorin), Tamil Nadu, established in ${company.founded}. It supplies edible, industrial, pickling and aquaculture salt in bulk.`,
  },
  {
    q: 'What types of salt does Ramesh Salt supply?',
    a: 'Free flow fine salt, powder salt, Celtic sea salt, non-iodised sea salt, non-iodised crystal salt, non-iodised free flow salt, aquaculture salt and pickling salt.',
  },
  {
    q: 'What pack sizes are available?',
    a: 'Salt is packed in 25 kg bags, 50 kg bags and jumbo bags.',
  },
  {
    q: 'Does Ramesh Salt export from Tuticorin port?',
    a: 'Yes. Export orders are shipped in containers through V.O. Chidambaranar Port in Tuticorin, which is close to the factory.',
  },
  {
    q: 'Are Thoothukudi and Tuticorin the same place?',
    a: 'Yes. Thoothukudi is the official name of the city, and Tuticorin is its older English name. Both are still used in the salt trade.',
  },
  {
    q: 'How do I get a bulk salt price from Ramesh Salt?',
    a: `Call or WhatsApp ${company.phoneDisplay}, or email ${company.email}, with the salt type, quantity, pack size and delivery location. The office is at ${fullAddress}.`,
  },
];
