export interface LockerCardSpec {
  id: 'small' | 'medium' | 'large';
  name: string;
  fits: string;
  lugAriaLabel: string;
  icons: Array<'li-cabin' | 'li-bp' | 'li-med' | 'li-lg'>;
  dimensions: string;
  bestValue?: boolean;
}

export const LOCKER_CARDS: LockerCardSpec[] = [
  {
    id: 'small',
    name: 'Small',
    fits: 'Fits 1 cabin bag or 2 backpacks',
    lugAriaLabel: '1 cabin bag or 2 backpacks',
    icons: ['li-cabin', 'li-bp', 'li-bp'],
    dimensions: '49x53x58 cm',
  },
  {
    id: 'medium',
    name: 'Medium',
    fits: '2 medium suitcases & backpack',
    lugAriaLabel: '2 medium suitcases and a backpack',
    icons: ['li-med', 'li-med', 'li-bp'],
    dimensions: '72x53x58 cm',
    bestValue: true,
  },
  {
    id: 'large',
    name: 'Large XL',
    fits: '2 large suitcases',
    lugAriaLabel: '2 large suitcases',
    icons: ['li-lg', 'li-lg'],
    dimensions: '85x53x58 cm',
  },
];

export const HOME_STEPS = [
  {
    num: 'Step 1',
    icon: 'phone' as const,
    titleHtml: 'Book Online',
    body: 'Select a date, storage duration, and locker size. Book in seconds and receive instant confirmation.',
  },
  {
    num: 'Step 2',
    icon: 'pin' as const,
    titleHtml: 'Reach Your <br>Locker Location',
    body: 'Visit our location in the heart of Yerevan, between Republic Square and the Opera, just a 3-minute walk from the metro.',
  },
  {
    num: 'Step 3',
    icon: 'lock' as const,
    titleHtml: 'Unlock with Your Secure Code',
    body: 'Use the PIN code sent to your email or available on our website to unlock your locker instantly.',
  },
  {
    num: 'Step 4',
    icon: 'suitcase' as const,
    titleHtml: 'Drop Off &amp; Explore <span class="nowrap">Hands-Free</span>',
    body: 'Store your luggage securely and explore the city hands-free. Pick up anytime during our opening hours, from 09:00 to 23:30, with flexible storage durations.',
  },
];

export const HOME_FEATURES = [
  {
    icon: 'key' as const,
    title: 'Unlimited Access',
    body: 'Re-enter and re-lock your smart bag locker using your phone anytime within your booking period.',
  },
  {
    icon: 'cancel' as const,
    title: '100% Free Cancellation',
    body: 'Cancel for free up to 24 hours before your scheduled check-in time, even if you change your mind.',
  },
  {
    icon: 'shield' as const,
    title: 'Insurance Included',
    body: 'Your luggage is protected with insurance coverage up to $500 for extra peace of mind.',
  },
];

export const WALKING_TIMES = [
  '<b>3 min</b>to metro',
  '<b>5 min</b>to Republic<br>Square',
  '<b>8 min</b>to Opera<br>House',
  '<b>12 min</b>to Matenadaran',
];
