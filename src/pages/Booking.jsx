import { Container, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import Field from '../components/Field.jsx';
import RouteLine from '../components/RouteLine.jsx';
import { BOOKING_VEHICLES } from '../data/vehicles.js';
import { useBooking } from '../context/BookingContext.jsx';
<<<<<<< HEAD
<<<<<<< HEAD
import { useAuth } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import { useState } from 'react';
=======
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
import { useAuth } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import { useState } from 'react';
>>>>>>> e80cfb2 (Frontend is Updated)
import { fmtINR } from '../utils.js';

export default function Booking() {
  const navigate = useNavigate();
  const { form, update, quote } = useBooking();
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
  const { user } = useAuth();
  const { addBooking, payAdvance } = useTrips();
  const [error, setError] = useState('');

<<<<<<< HEAD
  // TODO: backend ready aana: POST /api/bookings -> Razorpay order -> verify -> payAdvance
=======
  // TODO: once the backend is ready: POST /api/bookings -> Razorpay order -> verify -> payAdvance
>>>>>>> e80cfb2 (Frontend is Updated)
  const confirm = () => {
    setError('');
    if (!form.to.trim() || !form.date) {
      setError('Please enter the drop location and travel date.');
      return;
    }
    const b = addBooking({
      customerPhone: user.phone, customerName: user.name,
      from: form.from.trim() || 'Tirunelveli', to: form.to.trim(), dist: quote.dist,
      vehicle: quote.vehicle, date: form.date, time: form.time,
      total: quote.total, advance: quote.advance,
    });
<<<<<<< HEAD
    payAdvance(b.id); // demo: payment success nu eduthukuvom
    navigate('/receipt', { state: { id: b.id } });
  };
=======
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
    payAdvance(b.id); // demo: assume the payment succeeded
    navigate('/receipt', { state: { id: b.id } });
  };
>>>>>>> e80cfb2 (Frontend is Updated)

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<span className="eyebrow">Step 1 of 2 · Trip details</span>} />

        <div className="page-head">
          <h1>Book a vehicle</h1>
          <p>Fill in your route and we'll work out the fare and advance instantly.</p>
        </div>

        <div className="booking-grid">
          <div className="kv-card">
            <h3>Route</h3>
            <div className="field-row">
              <Field id="bk-from" label="Pickup location">
                <Form.Control id="bk-from" type="text" value={form.from} onChange={(e) => update({ from: e.target.value })} />
              </Field>
              <Field id="bk-to" label="Drop location">
                <Form.Control id="bk-to" type="text" placeholder="e.g. Kanyakumari" value={form.to} onChange={(e) => update({ to: e.target.value })} />
              </Field>
            </div>
            <div className="field-row">
              <Field id="bk-date" label="Travel date">
                <Form.Control id="bk-date" type="date" value={form.date} onChange={(e) => update({ date: e.target.value })} />
              </Field>
              <Field id="bk-time" label="Pickup time">
                <Form.Control id="bk-time" type="time" value={form.time} onChange={(e) => update({ time: e.target.value })} />
              </Field>
            </div>

            <h3 style={{ marginTop: 8 }}>Vehicle type</h3>
            <div className="vehicle-pick">
              {BOOKING_VEHICLES.map((v) => (
                <div
                  key={v.name}
                  className={'vpick' + (form.vehicle === v.name ? ' selected' : '')}
                  onClick={() => update({ vehicle: v.name })}
                >
                  <div className="ico">{v.ico}</div>
                  <div className="name">{v.name}</div>
                  <div className="rate">{v.label}</div>
                </div>
              ))}
            </div>

            <h3>Estimated distance</h3>
            <div className="slider-row">
              <label>Up &amp; down distance <b>{form.dist} km</b></label>
              <input
                type="range"
                min="20"
                max="600"
                step="2"
                value={form.dist}
                onChange={(e) => update({ dist: parseInt(e.target.value, 10) })}
              />
            </div>
          </div>

          <div className="sticky-ticket">
            <div className="route-ticket">
              <div className="rt-top"><span className="rt-id">Fare estimate</span><span className="rt-status pending">Awaiting advance</span></div>
              <div className="rt-route">
                <div className="rt-point"><div className="city">TVL</div><div className="label">Pickup</div></div>
                <RouteLine ico={quote.ico} />
                <div className="rt-point dest"><div className="city">{quote.destShort}</div><div className="label">Drop</div></div>
                <div className="rt-dist">{quote.dist} KM · UP &amp; DOWN · {quote.vehicle.toUpperCase()}</div>
              </div>
              <div className="fare-line"><span>Base fare</span><b>{fmtINR(quote.total)}</b></div>
              <div className="fare-line"><span>Advance to confirm</span><b>{fmtINR(quote.advance)}</b></div>
              <div className="fare-line"><span>Balance after trip</span><b>{fmtINR(quote.balance)}</b></div>
              <div className="fare-total"><span>Pay now</span><span>{fmtINR(quote.advance)}</span></div>
            </div>
<<<<<<< HEAD
<<<<<<< HEAD
            {error && <div className="alert alert-danger py-2 mt-3 mb-0" style={{ fontSize: 13 }}>{error}</div>}
            <Button variant="kv-marigold" className="w-100" style={{ marginTop: 14 }} onClick={confirm}>
=======
            <Button variant="kv-marigold" className="w-100" style={{ marginTop: 14 }} onClick={() => navigate('/receipt')}>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
            {error && <div className="alert alert-danger py-2 mt-3 mb-0" style={{ fontSize: 13 }}>{error}</div>}
            <Button variant="kv-marigold" className="w-100" style={{ marginTop: 14 }} onClick={confirm}>
>>>>>>> e80cfb2 (Frontend is Updated)
              Pay advance &amp; confirm booking
            </Button>
            <p className="form-note" style={{ textAlign: 'center' }}>You'll receive a confirmation and receipt immediately after payment.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
