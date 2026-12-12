export const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// '2026-12-18' + '06:30' -> '18 Dec, 6:30 AM'
export const fmtDate = (iso, time) => {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  let out = `${String(d).padStart(2, '0')} ${MONTHS[m - 1]}`;
  if (time) {
    const [hh, mm] = time.split(':').map(Number);
    out += `, ${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${hh >= 12 ? 'PM' : 'AM'}`;
  }
  return out;
};

export const VEHICLE_ICO = { Car: '🚗', Van: '🚐', Auto: '🛺', Bus: '🚌' };

// booking.status -> badge class + text
export const bookingBadge = (b) => {
  if (b.status === 'completed') return { cls: 'completed', text: 'Completed' };
  if (b.status === 'cancelled') return { cls: 'cancelled', text: 'Cancelled' };
  if (b.status === 'confirmed') return { cls: 'confirmed', text: 'Confirmed' };
  return { cls: 'pending', text: 'Advance due' };
};

export const isUpcoming = (b) => b.status === 'pending' || b.status === 'confirmed';

// money actually collected for a booking
export const collected = (b) => {
  if (b.status === 'cancelled') return 0;
  if (b.status === 'completed') return b.total;
  return b.advancePaid ? b.advance : 0;
};

export const initialsOf = (name) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
<<<<<<< HEAD
=======
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
