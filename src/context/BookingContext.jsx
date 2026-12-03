import { createContext, useContext, useMemo, useState } from 'react';
import { BOOKING_VEHICLES } from '../data/vehicles.js';

const BookingContext = createContext(null);
export const useBooking = () => useContext(BookingContext);

export function BookingProvider({ children }) {
  const [form, setForm] = useState({
    from: 'Tirunelveli',
    to: '',
    date: '',
    time: '06:30',
    vehicle: 'Car',
    dist: 312,
  });

  const update = (patch) => setForm((p) => ({ ...p, ...patch }));

  // fare calculator - same logic as the prototype
  const quote = useMemo(() => {
    const v = BOOKING_VEHICLES.find((x) => x.name === form.vehicle) || BOOKING_VEHICLES[0];
    const total = form.dist * v.rate;
    let advance = Math.round((total * 0.2) / 100) * 100;
    if (advance < 1000) advance = 1000;
    const toVal = form.to.trim();
    return {
      dist: form.dist,
      total,
      advance,
      balance: total - advance,
      vehicle: v.name,
      ico: v.ico,
      dest: toVal || 'Kanyakumari',
      destShort: toVal ? toVal.slice(0, 3).toUpperCase() : '???',
    };
  }, [form]);

  return (
    <BookingContext.Provider value={{ form, update, quote }}>
      {children}
    </BookingContext.Provider>
  );
}
