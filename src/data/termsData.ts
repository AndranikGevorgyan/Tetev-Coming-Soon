export interface TermsSection {
  id: string;
  tocLabel: string;
  heading: string;
  leadParagraphs?: string[];
  bullets?: string[];
  trailingParagraphs?: string[];
  trailingHtml?: string[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 't1',
    tocLabel: 'About these terms',
    heading: '1. About these terms',
    leadParagraphs: [
      'By booking or using a Tetev locker you agree to these terms. “Tetev”, “we” and “us” mean Tetev Lockers. “You” means the person who makes the booking. All prices are in US dollars and are charged in Armenian dram (AMD) at the exchange rate on the day of payment.',
    ],
  },
  {
    id: 't2',
    tocLabel: 'Opening hours and access',
    heading: '2. Opening hours and access',
    bullets: [
      'The locker room is open every day from 09:00 to 23:30.',
      'You can drop off and collect items only during opening hours.',
      'If your booking ends after 23:30, or you arrive after 23:30, you can collect your items the next day from 09:00. You pay for the extra hours or night.',
    ],
  },
  {
    id: 't3',
    tocLabel: 'Booking, payment and cancellation',
    heading: '3. Booking, payment and cancellation',
    bullets: [
      'Bookings are paid in advance online.',
      'Cancel 24 hours or more before the booking starts: full (100%) refund.',
      'Cancel less than 24 hours before the start, or do not come: no refund.',
    ],
  },
  {
    id: 't4',
    tocLabel: 'Late pickup',
    heading: '4. Late pickup',
    bullets: [
      'Your access code stops working when your booking ends.',
      'To open the locker after that, you pay a $60 late fee plus the hourly rate for the extra time, in the app.',
      'The locker opens once payment is complete.',
    ],
  },
  {
    id: 't5',
    tocLabel: 'Items left after the booking',
    heading: '5. Items left after the booking',
    bullets: [
      'You pay the $60 late fee plus the daily rate for each extra day.',
      '48 hours after your booking ends, two Tetev staff members will open the locker on video, write a list of the items and move them to our storage room.',
      'A daily storage fee applies while we keep your items.',
      'On request, we can send your items to you. You pay the shipping cost.',
    ],
  },
  {
    id: 't6',
    tocLabel: 'Abandoned items',
    heading: '6. Abandoned items',
    bullets: [
      'Items not collected within 30 days after the booking ends are considered abandoned.',
      'Before that, we send you written notices by email and SMS and keep proof that they were sent.',
      'After that, we may sell, donate or dispose of the items as Armenian law allows. Money from a sale, minus what you owe us, belongs to you.',
      'Passports, ID cards and other official documents are handed to the police.',
    ],
  },
  {
    id: 't7',
    tocLabel: 'What you may not store',
    heading: '7. What you may not store',
    leadParagraphs: ['You must not store:'],
    bullets: [
      'animals;',
      'drugs, stolen goods, pornographic material or unlicensed weapons;',
      'flammable, explosive or hazardous materials (for example chemicals, fireworks, paints);',
      'waste or garbage;',
      'perishable, unpackaged or spillable food, or unsealed liquids;',
      'anything with a strong smell or that makes noise;',
      'items left for another person to pick up.',
    ],
    trailingParagraphs: [
      'Food is allowed only if it is packaged, does not spill and has no smell. If we have to remove or clean prohibited items, you pay a $150 removal/cleaning fee.',
    ],
  },
  {
    id: 't8',
    tocLabel: 'Valuables, electronics and documents',
    heading: '8. Valuables, electronics and documents',
    bullets: [
      'Do not leave passports, ID cards or travel documents in a locker.',
      'We do not recommend storing phones, laptops, tablets or other electronics. If you do, it is at your own risk and they are not insured.',
      'Items worth more than $500 are not allowed and are not insured.',
      'Valuables are stored at your own risk. Except as set out in section 11, our liability is limited to the amount you paid for the booking.',
    ],
  },
  {
    id: 't9',
    tocLabel: 'Damage to lockers',
    heading: '9. Damage to lockers',
    bullets: [
      'You are responsible for damage your items cause, including spills.',
      'You pay a daily fee for each day the locker cannot be used, plus the repair or replacement cost for that locker size.',
    ],
  },
  {
    id: 't10',
    tocLabel: 'If a locker does not open',
    heading: '10. If a locker does not open',
    bullets: [
      'Do not force the door. Call Tetev; we are available 24/7.',
      'Our staff can open the locker with a master code.',
      'If the problem is our fault, we refund your booking and help you.',
    ],
  },
  {
    id: 't11',
    tocLabel: 'Theft, loss and claims',
    heading: '11. Theft, loss and claims',
    bullets: [
      'Theft from a locker is insured up to $1,000 per locker, only with a police report. Valuables are excluded (see section 8).',
      'To make a claim, tell Tetev within 2 working days and file a police report within 48 hours.',
      'You must provide proof that you own the items and of their value.',
      'We check the locker’s open/close records and CCTV recordings when we review a claim.',
    ],
  },
  {
    id: 't12',
    tocLabel: 'Illegal items and our right to open lockers',
    heading: '12. Illegal items and our right to open lockers',
    bullets: [
      'Drugs and weapons are strictly banned.',
      'We may open a locker for safety reasons or when the police ask us to.',
      'Illegal items are handed to the police and the user is reported.',
      'A $150 penalty applies. Dangerous items are removed or destroyed at the owner’s cost.',
    ],
  },
  {
    id: 't13',
    tocLabel: 'Reminders',
    heading: '13. Reminders',
    bullets: [
      'We email you 30 minutes and 15 minutes before your booking ends, with a link to extend it.',
    ],
  },
  {
    id: 't14',
    tocLabel: 'Law and contact',
    heading: '14. Law and contact',
    leadParagraphs: ['These terms are governed by the laws of the Republic of Armenia.'],
    trailingHtml: [
      'Tetev Lockers, Nalbandyan 19, Yerevan · Phone: <a href="tel:+37494599000">+374 94 599 000</a> · Email: <a href="mailto:support@tetev.am">support@tetev.am</a>',
    ],
  },
];

export const FEE_SUMMARY_ROWS: Array<{ item: string; fee: string }> = [
  { item: 'Late pickup', fee: '$60 + hourly rate' },
  { item: 'Items left after booking', fee: '$60 + daily rate per extra day + daily storage' },
  { item: 'Return shipping', fee: 'Actual shipping cost' },
  { item: 'Prohibited items removal/cleaning', fee: '$150' },
  { item: 'Drugs or weapons', fee: '$150 penalty' },
  { item: 'Damage to locker', fee: 'Daily downtime fee + repair/replacement' },
  { item: 'Cancellation less than 24h before / no-show', fee: 'No refund' },
  { item: 'Theft cover (with police report)', fee: 'Up to $1,000 per locker' },
];
