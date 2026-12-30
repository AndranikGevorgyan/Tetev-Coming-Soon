export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqCategory {
  id: 'booking' | 'access' | 'sizes' | 'pricing' | 'security' | 'location';
  tabLabel: string;
  heading: string;
  items: FaqItem[];
}

export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How long can I rent a locker?',
    a: 'Choose 4, 8 or 24 hours when you book. Pick-up is possible anytime during our opening hours, 09:00 – 23:30.',
  },
  {
    q: 'What are your opening hours?',
    a: 'We are open every day from 09:00 to 23:30 at Nalbandyan 19, Yerevan.',
  },
  {
    q: 'How do I open my locker?',
    a: 'After booking you receive a locker number and a PIN code by email. Enter the code on the locker to open it — you can re-open and re-lock it anytime within your booking.',
  },
  {
    q: 'Which locker size do I need?',
    a: 'Small fits 1 cabin bag or 2 backpacks, Medium fits 2 medium suitcases and a backpack, and Large XL fits 2 large suitcases.',
  },
  {
    q: 'Can I cancel my booking?',
    a: 'Yes — cancel for free up to 24 hours before your scheduled check-in time.',
  },
  {
    q: 'Is my luggage insured?',
    a: 'Every booking includes insurance coverage up to $500, and the location has 24/7 video surveillance.',
  },
  {
    q: 'How do I pay?',
    a: 'Bookings are paid online by card when you reserve your locker.',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'booking',
    tabLabel: 'Booking',
    heading: 'Booking & Reservations',
    items: [
      {
        q: 'How do I book a locker?',
        a: 'Choose your date, drop-off time, storage duration and locker size on our website, then pay securely by card. You’ll instantly receive a confirmation email with your locker number and a 6-digit PIN code.',
      },
      {
        q: 'Can I book in advance?',
        a: 'Yes. You can book for today or for any future date. We recommend booking ahead during summer, holidays and big events, when lockers fill up quickly.',
      },
      {
        q: 'Can I change or cancel my reservation?',
        a: 'You can cancel for free up to 24 hours before your scheduled check-in time. To change the date, time or locker size, go to My Bookings or contact us at least 24 hours in advance — changes depend on availability.',
      },
    ],
  },
  {
    id: 'access',
    tabLabel: 'Locker Access',
    heading: 'Locker Access & Usage',
    items: [
      {
        q: 'How do I open my locker?',
        a: 'Come to Nalbandyan 19, find the locker number from your confirmation email and enter your 6-digit PIN on its keypad. The door unlocks instantly — no keys and no staff needed.',
      },
      {
        q: 'Can I access my locker multiple times?',
        a: 'Yes. Open and re-lock your locker as many times as you like during your booking period and our opening hours, at no extra cost.',
      },
      {
        q: 'What if I forget my PIN code?',
        a: 'Your PIN is in your confirmation email and in My Bookings. If you can’t find it, contact our 24/7 support with your booking details and we’ll resend it.',
      },
      {
        q: 'What happens if I pick up my luggage late?',
        a: 'Your PIN works until the end of your booking. If you’re running late, extend your booking before it ends. If it has already expired, contact us — we’ll help you collect your bags, and the extra time is charged at the regular rate.',
      },
    ],
  },
  {
    id: 'sizes',
    tabLabel: 'Locker Sizes',
    heading: 'Locker Sizes & Capacity',
    items: [
      {
        q: 'What locker sizes are available?',
        a: 'Small (49×53×58 cm) fits 1 cabin bag or 2 backpacks. Medium (72×53×58 cm) fits 2 medium suitcases and a backpack. Large XL (85×53×58 cm) fits 2 large suitcases.',
      },
      {
        q: 'How many bags can I store?',
        a: 'As many as fit in your locker. You rent the whole locker, not individual bags — friends travelling with you can share it, as long as the door closes easily.',
      },
      {
        q: 'What items are not allowed?',
        a: 'Food and perishable items, strong-smelling products, flammable, explosive or hazardous materials, weapons, illegal items and animals. Please don’t leave cash, jewellery or other high-value items in the locker.',
      },
    ],
  },
  {
    id: 'pricing',
    tabLabel: 'Pricing',
    heading: 'Pricing & Payments',
    items: [
      {
        q: 'How is locker pricing calculated?',
        a: 'The price depends on the locker size and the storage duration you choose. Small: $8 for 4 hours, $12 for 8 hours, $16 for 24 hours. Medium: $12, $15 and $20. Large XL: $16, $18 and $25. Longer bookings are charged per day, and you pay once, upfront.',
      },
      {
        q: 'Is the price per bag or per locker?',
        a: 'Per locker. You rent the whole locker, not individual bags, so you pay the same price however many bags you fit inside.',
      },
      {
        q: 'Can I extend my booking?',
        a: 'Yes, as long as your locker isn’t reserved by someone else after you. Extend from My Bookings or the link in your confirmation email before your booking ends, and pay only for the extra time.',
      },
      {
        q: 'What happens if I exceed my booking duration?',
        a: 'Your PIN stops working when your booking ends. Contact our 24/7 support and we’ll help you collect your bags — the extra time is charged at the regular rate. To avoid this, extend your booking before it ends.',
      },
      {
        q: 'Are there any additional fees?',
        a: 'No hidden fees. The price you see at checkout is final and already includes insurance. You only pay more if you choose to extend your booking.',
      },
      {
        q: 'Can I cancel and receive a refund?',
        a: 'Yes. Cancel for free up to 24 hours before your check-in time and the full amount is returned to the card you paid with.',
      },
      {
        q: 'Can I store multiple bags in one locker?',
        a: 'Yes. Store as many bags as fit in your locker, as long as the door closes easily — friends travelling with you can share it too.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'We accept online payments by credit or debit card. Payment is made securely when you book — there’s no cash payment at the location.',
      },
    ],
  },
  {
    id: 'security',
    tabLabel: 'Security',
    heading: 'Security & Insurance',
    items: [
      {
        q: 'Is my luggage safe?',
        a: 'Yes. The location has 24/7 video surveillance, and each locker opens only with the unique PIN code linked to your booking.',
      },
      {
        q: 'Is my luggage insured?',
        a: 'Yes. Every booking includes insurance coverage of up to $500 for extra peace of mind.',
      },
      {
        q: 'What happens if my belongings are damaged or lost?',
        a: 'Contact our 24/7 support as soon as possible with your booking details and photos of the damage. We’ll review your case and cover eligible claims under the included insurance, up to $500.',
      },
    ],
  },
  {
    id: 'location',
    tabLabel: 'Location',
    heading: 'Location & Opening Hours',
    items: [
      {
        q: 'Where are the lockers located?',
        a: 'At 19 Nalbandyan St, Yerevan 0010 — between Republic Square and the Opera, just a 3-minute walk from the metro. Use the entrance from the yard, 2nd entrance, second floor, left door.',
      },
      {
        q: 'What are the opening hours?',
        a: 'We’re open every day from 09:00 to 23:30.',
      },
      {
        q: 'Can I store my luggage overnight?',
        a: 'Yes. Choose the 24-hour option when booking. Drop-off and pick-up are available during our opening hours, 09:00–23:30.',
      },
      {
        q: 'How do I get there from the airport?',
        a: 'Zvartnots Airport is about 12 km from the city centre. A taxi via the GG or Yandex Go app takes around 20–30 minutes — ask for 19 Nalbandyan Street. You can also take the Airport Express bus 201 to the city centre and walk a few minutes from there.',
      },
    ],
  },
];
