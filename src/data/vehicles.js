// Vehicles page data
export const VEHICLES = [
  {
    id: 'car',
    name: 'Car',
    ico: '🚗',
    sub: 'Sedan · 4 passengers',
    rate: 33,
    desc: 'A comfortable sedan for families and small groups. Best for outstation runs, temple trips, airport and railway transfers.',
    specs: [
      ['Seats', '4 + driver'],
      ['Luggage', '2 large bags'],
      ['Air conditioning', 'AC'],
      ['Coverage', 'Local & outstation'],
      ['Rate', '₹33 per km'],
      ['Vehicle', 'Sedan or similar'],
    ],
    chips: ['Driver included', 'Fuel included', 'Phone charging', 'Music system'],
    fares: [
      ['Tirunelveli → Courtallam', '90 km', '₹2,970'],
      ['Tirunelveli → Madurai', '250 km', '₹8,250'],
      ['Tirunelveli → Kanyakumari', '312 km', '₹10,296'],
    ],
    note: 'Sample fares are up & down totals at ₹33 / km.',
    cta: 'Book this car',
  },
  {
    id: 'van',
    name: 'Van',
    ico: '🚐',
    sub: 'Group · 7–10 passengers',
    rate: 40,
    desc: 'Room for the whole group. Suited to family functions, weddings, pilgrimages and tours where everyone travels together.',
    specs: [
      ['Seats', '7–10 + driver'],
      ['Luggage', 'Rear carrier space'],
      ['Air conditioning', 'AC'],
      ['Coverage', 'Local & outstation'],
      ['Rate', '₹40 per km'],
      ['Vehicle', 'Van or similar'],
    ],
    chips: ['Driver included', 'Fuel included', 'Push-back seats', 'Group friendly'],
    fares: [
      ['Tirunelveli → Courtallam', '90 km', '₹3,600'],
      ['Tirunelveli → Madurai', '250 km', '₹10,000'],
      ['Tirunelveli → Kanyakumari', '312 km', '₹12,480'],
    ],
    note: 'Sample fares are up & down totals at ₹40 / km.',
    cta: 'Book this van',
  },
  {
    id: 'auto',
    name: 'Auto',
    ico: '🛺',
    sub: 'Town rides · 3 passengers',
    rate: 20,
    desc: 'Quick and affordable for short trips around town: market, bus stand, railway junction or home.',
    specs: [
      ['Seats', '3 + driver'],
      ['Luggage', 'Small bags only'],
      ['Air conditioning', 'Open-air'],
      ['Coverage', 'Local town only'],
      ['Rate', '₹20 per km'],
      ['Vehicle', 'Auto rickshaw'],
    ],
    chips: ['Driver included', 'Fuel included', 'Best for short trips'],
    fares: [
      ['Short hop', '5 km', '₹100'],
      ['Junction to home', '8 km', '₹160'],
      ['Across town', '15 km', '₹300'],
    ],
    note: 'Autos run within Tirunelveli town only, not outstation.',
    cta: 'Book this auto',
  },
  {
    id: 'bus',
    name: 'Bus',
    ico: '🚌',
    sub: 'Large groups · Coming soon',
    soon: true,
    desc: 'Large group and tour travel, added as KAVI Travels grows. Seats, rates and features will be listed here once buses are available.',
  },
];

// Booking page - vehicle picker
export const BOOKING_VEHICLES = [
  { name: 'Car', ico: '🚗', rate: 33, label: '₹33 / km' },
  { name: 'Van', ico: '🚐', rate: 40, label: '₹40 / km' },
  { name: 'Auto', ico: '🛺', rate: 20, label: '₹20 / km · local only' },
];

// Register vehicle page - type picker
export const REGISTER_TYPES = [
  { name: 'Car', ico: '🚗', seats: 4, rate: 33, label: '4 seats' },
  { name: 'Van', ico: '🚐', seats: 7, rate: 40, label: '7–10 seats' },
  { name: 'Auto', ico: '🛺', seats: 3, rate: 20, label: '3 seats · local' },
];
