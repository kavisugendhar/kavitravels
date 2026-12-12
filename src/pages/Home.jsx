import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import Footer from '../components/Footer.jsx';
import RouteLine from '../components/RouteLine.jsx';

const FLEET = [
  { ico: '🚗', name: 'Car', text: '4-seater sedans for family trips & outstation runs.' },
  { ico: '🚐', name: 'Van', text: '7–10 seater for groups, functions and pilgrimages.' },
  { ico: '🛺', name: 'Auto', text: 'Quick, affordable rides across town.' },
  { ico: '🚌', name: 'Bus', text: 'Large group & tour travel, added as we scale.', soon: true },
];

const STEPS = [
  ['01', 'Choose route & vehicle', 'Enter pickup, drop and travel date. We estimate distance and fare instantly.'],
  ['02', 'Pay ₹2,000 to confirm', 'An advance payment locks your vehicle and generates your confirmation and receipt.'],
  ['03', 'Travel, settle later', 'Ride with your assigned agent and pay the remaining balance after the trip.'],
];

const TAGS = ['Vehicle owner sign-up', 'Live tracking', 'Online payments', 'WhatsApp alerts', 'Ratings & reviews', 'Admin analytics'];

export default function Home() {
  const navigate = useNavigate();
  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader
          full
          actions={
<<<<<<< HEAD
<<<<<<< HEAD
            <Button variant="kv-marigold" size="sm" onClick={() => navigate('/booking')}>Book a ride</Button>
=======
            <>
              <Button variant="kv-ghost" size="sm" onClick={() => navigate('/account')}>Log in</Button>
              <Button variant="kv-marigold" size="sm" onClick={() => navigate('/booking')}>Book a ride</Button>
            </>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
            <Button variant="kv-marigold" size="sm" onClick={() => navigate('/booking')}>Book a ride</Button>
>>>>>>> e80cfb2 (Frontend is Updated)
          }
        />

        <div className="hero">
          <div>
            <span className="eyebrow">Advance ₹2,000 · Confirm in minutes</span>
            <h1>
              Your route,<br />
              <em>booked and confirmed</em><br />
              before you pack.
            </h1>
            <p className="lede">
              Tell us where you're headed, pick a car, van or auto, and pay a small advance to lock in your driver — the rest settles after the trip.
            </p>
            <div className="cta-row">
              <Button variant="kv-primary" onClick={() => navigate('/booking')}>Plan a trip →</Button>
              <Button variant="kv-ghost" onClick={() => navigate('/customer')}>Track a booking</Button>
            </div>
            <div className="microcopy">EXAMPLE ROUTE · TIRUNELVELI ⇄ KANYAKUMARI · 312 KM</div>
          </div>

          <div className="route-ticket">
            <div className="rt-top">
              <span className="rt-id">KAVI-20481</span>
              <span className="rt-status confirmed">Confirmed</span>
            </div>
            <div className="rt-route">
              <div className="rt-point"><div className="city">TVL</div><div className="label">Tirunelveli</div></div>
              <RouteLine ico="🚗" />
              <div className="rt-point dest"><div className="city">NKL</div><div className="label">Kanyakumari</div></div>
              <div className="rt-dist">312 KM · UP &amp; DOWN · SEDAN</div>
            </div>
            <div className="rt-gauge">
              <div className="g-labels">
                <span>Advance paid <b>₹2,000</b></span>
                <span>Balance on trip <b>₹8,000</b></span>
              </div>
              <div className="g-bar"><div className="fill" style={{ width: '20%' }}></div></div>
            </div>
            <div className="rt-foot">
              <span>Total fare <b>₹10,000</b></span>
              <span>Departs <b>04 Sep, 6:30 AM</b></span>
            </div>
          </div>
        </div>

        <div className="fleet-strip">
          <span className="eyebrow">Choose your vehicle</span>
          <div className="fleet-grid">
            {FLEET.map((f) => (
              <div key={f.name} className={'fleet-card' + (f.soon ? ' soon' : '')}>
                <div className="ico">{f.ico}</div>
                <h3>{f.name}{f.soon && <> <span className="pill">Coming soon</span></>}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <Button variant="kv-ghost" size="sm" onClick={() => navigate('/vehicles')}>See full vehicle details →</Button>
          </div>
        </div>

        <div className="howitworks">
          <span className="eyebrow">How booking works</span>
          <div className="steps">
            {STEPS.map(([num, title, text]) => (
              <div className="step" key={num}>
                <div className="num">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="vision-band">
          <div>
            <h2>From a local booking site to a full travel platform.</h2>
            <p>
              KAVI Travels is built to grow — vehicle owners across town will list their own cars, vans and autos, with drivers, live tracking and reports layered in over time.
            </p>
            <Button variant="kv-marigold" style={{ marginTop: 18 }} onClick={() => navigate('/register-vehicle')}>
              Register your vehicle
            </Button>
          </div>
          <div className="vision-tags">
            {TAGS.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </Container>
      <Footer />
    </section>
  );
}
