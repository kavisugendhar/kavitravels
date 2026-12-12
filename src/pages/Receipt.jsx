import { Container, Button } from 'react-bootstrap';
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import RouteLine from '../components/RouteLine.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import { fmtINR, fmtDate, VEHICLE_ICO } from '../utils.js';

export default function Receipt() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { bookings } = useTrips();

<<<<<<< HEAD
  // booking id state la irundhu; illana indha customer oda latest booking
=======
  // booking id from router state; otherwise this customer's latest booking
>>>>>>> e80cfb2 (Frontend is Updated)
  const mine = bookings.filter((b) => b.customerPhone === user.phone);
  const b = mine.find((x) => x.id === location.state?.id) || mine[0];
  if (!b) return <Navigate to="/booking" replace />;
  const q = { ico: VEHICLE_ICO[b.vehicle], dest: b.to, dist: b.dist, vehicle: b.vehicle, total: b.total, advance: b.advance, balance: b.total - b.advance };
<<<<<<< HEAD
=======
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import RouteLine from '../components/RouteLine.jsx';
import { useBooking } from '../context/BookingContext.jsx';
import { fmtINR } from '../utils.js';

export default function Receipt() {
  const navigate = useNavigate();
  const { quote: q } = useBooking();
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader />
        <div className="page-head" style={{ textAlign: 'center' }}>
          <h1>Booking confirmed</h1>
          <p>Your advance payment went through — here's your receipt.</p>
        </div>

        <div className="receipt-wrap">
          <div className="ticket">
            <div className="ticket-head">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '.02em' }}>KAVI TRAVELS</div>
                <div style={{ fontSize: 11, color: '#C9C4B4' }}>Booking receipt</div>
              </div>
              <div className="ok">✓</div>
            </div>
            <div className="ticket-body">
<<<<<<< HEAD
<<<<<<< HEAD
              <div className="rt-top"><span className="rt-id">{b.id}</span><span className="rt-status confirmed">Confirmed</span></div>
              <div className="rt-route">
                <div className="rt-point"><div className="city">{b.from.slice(0, 3).toUpperCase()}</div><div className="label">{b.from}</div></div>
=======
              <div className="rt-top"><span className="rt-id">KAVI-20481</span><span className="rt-status confirmed">Confirmed</span></div>
              <div className="rt-route">
                <div className="rt-point"><div className="city">TVL</div><div className="label">Tirunelveli</div></div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
              <div className="rt-top"><span className="rt-id">{b.id}</span><span className="rt-status confirmed">Confirmed</span></div>
              <div className="rt-route">
                <div className="rt-point"><div className="city">{b.from.slice(0, 3).toUpperCase()}</div><div className="label">{b.from}</div></div>
>>>>>>> e80cfb2 (Frontend is Updated)
                <RouteLine ico={q.ico} />
                <div className="rt-point dest">
                  <div className="city">{q.dest.slice(0, 3).toUpperCase()}</div>
                  <div className="label">{q.dest}</div>
                </div>
                <div className="rt-dist">{q.dist} KM · UP &amp; DOWN · {q.vehicle.toUpperCase()}</div>
              </div>
              <div className="fare-line"><span>Total fare</span><b>{fmtINR(q.total)}</b></div>
              <div className="fare-line"><span>Advance paid</span><b style={{ color: 'var(--teal)' }}>{fmtINR(q.advance)}</b></div>
              <div className="fare-line"><span>Balance due on trip</span><b>{fmtINR(q.balance)}</b></div>
<<<<<<< HEAD
<<<<<<< HEAD
              <div className="fare-line"><span>Departure</span><b>{fmtDate(b.date, b.time)}</b></div>
=======
              <div className="fare-line"><span>Departure</span><b>04 Sep · 6:30 AM</b></div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
              <div className="fare-line"><span>Departure</span><b>{fmtDate(b.date, b.time)}</b></div>
>>>>>>> e80cfb2 (Frontend is Updated)
            </div>
            <div className="perf"></div>
            <div className="ticket-scan">
              <div className="qr" aria-hidden="true"></div>
              <div style={{ textAlign: 'right', fontSize: 11.5, color: 'var(--slate)' }}>
                Show this at pickup<br />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}>Agent assigned within 2 hrs</span>
              </div>
            </div>
            <div className="ticket-actions">
              <Button variant="kv-ghost" className="w-100" onClick={() => window.print()}>Download receipt</Button>
              <Button variant="kv-primary" className="w-100" onClick={() => navigate('/customer')}>Go to my bookings</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
