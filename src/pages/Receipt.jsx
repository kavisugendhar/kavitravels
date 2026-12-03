import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import RouteLine from '../components/RouteLine.jsx';
import { useBooking } from '../context/BookingContext.jsx';
import { fmtINR } from '../utils.js';

export default function Receipt() {
  const navigate = useNavigate();
  const { quote: q } = useBooking();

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
              <div className="rt-top"><span className="rt-id">KAVI-20481</span><span className="rt-status confirmed">Confirmed</span></div>
              <div className="rt-route">
                <div className="rt-point"><div className="city">TVL</div><div className="label">Tirunelveli</div></div>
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
              <div className="fare-line"><span>Departure</span><b>04 Sep · 6:30 AM</b></div>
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
