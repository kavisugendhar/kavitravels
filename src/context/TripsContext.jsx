import { createContext, useContext, useState } from 'react';

const TripsContext = createContext(null);
export const useTrips = () => useContext(TripsContext);

const KEY = 'kavi_bookings';

/*
  Booking statuses:
<<<<<<< HEAD
   pending   = advance kudukkala
   confirmed = advance paid (agent assign aagalam)
   completed = trip mudinjathu
   cancelled
  DEMO ONLY: backend ready aana GET/POST /api/bookings la irundhu replace pannunga.
=======
   pending   = advance not paid yet
   confirmed = advance paid (agent can be assigned)
   completed = trip finished
   cancelled
  DEMO ONLY: once the backend is ready, replace this with GET/POST /api/bookings.
>>>>>>> e80cfb2 (Frontend is Updated)
*/
const SEED = [
  { id: 'KAVI-20481', customerPhone: '9876543210', customerName: 'Meena S.', agentPhone: '9876500001', from: 'Tirunelveli', to: 'Kanyakumari', dist: 312, vehicle: 'Van', date: '2026-12-18', time: '06:30', total: 12480, advance: 2500, advancePaid: true, status: 'confirmed' },
  { id: 'KAVI-20475', customerPhone: '9876543210', customerName: 'Meena S.', agentPhone: null, from: 'Tirunelveli', to: 'Courtallam', dist: 90, vehicle: 'Car', date: '2026-12-21', time: '07:00', total: 2970, advance: 1000, advancePaid: false, status: 'pending' },
  { id: 'KAVI-19980', customerPhone: '9876543210', customerName: 'Meena S.', agentPhone: 'ghost', from: 'Tirunelveli', to: 'Town local', dist: 8, vehicle: 'Auto', date: '2026-11-12', time: '17:45', total: 160, advance: 1000, advancePaid: true, status: 'completed' },
  { id: 'KAVI-20490', customerPhone: '9876543211', customerName: 'Arun P.', agentPhone: '9876500002', from: 'Tirunelveli', to: 'Madurai', dist: 250, vehicle: 'Car', date: '2026-12-20', time: '06:00', total: 8250, advance: 1700, advancePaid: true, status: 'confirmed' },
  { id: 'KAVI-20493', customerPhone: '9876543211', customerName: 'Arun P.', agentPhone: null, from: 'Tirunelveli', to: 'Rameswaram', dist: 380, vehicle: 'Van', date: '2026-12-28', time: '05:30', total: 15200, advance: 3000, advancePaid: true, status: 'confirmed' },
  { id: 'KAVI-20301', customerPhone: '9876543212', customerName: 'Deepa V.', agentPhone: '9876500001', from: 'Tirunelveli', to: 'Courtallam', dist: 90, vehicle: 'Van', date: '2026-11-21', time: '07:00', total: 3600, advance: 1000, advancePaid: true, status: 'completed' },
  { id: 'KAVI-20244', customerPhone: '9876543212', customerName: 'Deepa V.', agentPhone: '9876500002', from: 'Tirunelveli', to: 'Kanyakumari', dist: 312, vehicle: 'Car', date: '2026-11-04', time: '06:30', total: 10296, advance: 2100, advancePaid: true, status: 'completed' },
].map((b) => (b.agentPhone === 'ghost' ? { ...b, agentPhone: '9876500003' } : b));

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(raw)) return raw;
  } catch { /* ignore */ }
  try { localStorage.setItem(KEY, JSON.stringify(SEED)); } catch { /* ignore */ }
  return SEED;
};

export function TripsProvider({ children }) {
  const [bookings, setBookings] = useState(load);

  const persist = (next) => {
    setBookings(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const patch = (id, changes) => persist(bookings.map((b) => (b.id === id ? { ...b, ...changes } : b)));

  const addBooking = (data) => {
    const max = bookings.reduce((m, b) => Math.max(m, parseInt(b.id.replace(/\D/g, ''), 10) || 0), 20500);
    const booking = {
      agentPhone: null, advancePaid: false, status: 'pending', ...data,
      id: `KAVI-${max + 1}`,
    };
    persist([booking, ...bookings]);
    return booking;
  };

<<<<<<< HEAD
  // TODO: Razorpay verify success ku apram intha function ah call pannunga
=======
  // TODO: call this function after Razorpay verification succeeds
>>>>>>> e80cfb2 (Frontend is Updated)
  const payAdvance = (id) => patch(id, { advancePaid: true, status: 'confirmed' });
  const assignAgent = (id, agentPhone) => patch(id, { agentPhone: agentPhone || null });
  const complete = (id) => patch(id, { status: 'completed' });
  const cancel = (id) => patch(id, { status: 'cancelled' });

  return (
    <TripsContext.Provider value={{ bookings, addBooking, payAdvance, assignAgent, complete, cancel }}>
      {children}
    </TripsContext.Provider>
  );
}
