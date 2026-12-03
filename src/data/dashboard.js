// Dummy data - backend ready aana API la irundhu replace pannalam
export const CUSTOMER_BOOKINGS = [
  { ico: '🚗', route: 'Tirunelveli → Kanyakumari', meta: 'KAVI-20481 · 312 km · Car', date: '04 Sep, 6:30 AM', status: 'upcoming', badge: 'confirmed', badgeText: 'Confirmed', paid: '₹2,000 paid', bal: '₹8,296 due' },
  { ico: '🚐', route: 'Tirunelveli → Courtallam', meta: 'KAVI-20475 · 90 km · Van', date: '21 Sep, 7:00 AM', status: 'upcoming', badge: 'pending', badgeText: 'Advance due', paid: '₹0 paid', bal: 'Pay to confirm' },
  { ico: '🛺', route: 'Town local — Junction to home', meta: 'KAVI-19980 · 8 km · Auto', date: '12 Aug, 5:45 PM', status: 'completed', badge: 'completed', badgeText: 'Completed', paid: '₹240 total', bal: 'Fully paid' },
  { ico: '🚗', route: 'Tirunelveli → Madurai', meta: 'KAVI-19654 · 250 km · Car', date: '02 Jul, 6:00 AM', status: 'completed', badge: 'completed', badgeText: 'Completed', paid: '₹8,250 total', bal: 'Fully paid' },
];

export const AGENT_TRIPS = [
  { date: '04 Sep', customer: 'Meena S.', route: 'Tirunelveli → Kanyakumari', dist: '312 km', fare: '₹10,296', status: 'upcoming', badge: 'confirmed', badgeText: 'Confirmed' },
  { date: '06 Sep', customer: 'Arun P.', route: 'Tirunelveli → Madurai', dist: '250 km', fare: '₹8,250', status: 'upcoming', badge: 'confirmed', badgeText: 'Confirmed' },
  { date: '21 Sep', customer: 'Deepa V.', route: 'Tirunelveli → Courtallam', dist: '90 km', fare: '₹3,600', status: 'upcoming', badge: 'pending', badgeText: 'Advance due' },
  { date: '27 Aug', customer: 'Suresh N.', route: 'Tirunelveli → Rameswaram', dist: '380 km', fare: '₹12,540', status: 'completed', badge: 'completed', badgeText: 'Completed' },
  { date: '19 Aug', customer: 'Priya K.', route: 'Tirunelveli → Kanyakumari', dist: '312 km', fare: '₹10,296', status: 'completed', badge: 'completed', badgeText: 'Completed' },
];
