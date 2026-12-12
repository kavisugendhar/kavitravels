import { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import Footer from '../components/Footer.jsx';
import { VEHICLES } from '../data/vehicles.js';
import { useBooking } from '../context/BookingContext.jsx';

const FILTERS = [['all', 'All vehicles'], ['car', 'Car'], ['van', 'Van'], ['auto', 'Auto'], ['bus', 'Bus']];

export default function Vehicles() {
  const navigate = useNavigate();
  const { update } = useBooking();
  const [filter, setFilter] = useState('all');

  const bookVehicle = (name) => {
    update({ vehicle: name });
    navigate('/booking');
  };

  const list = VEHICLES.filter((v) => filter === 'all' || v.id === filter);

  return (
    <section className="screen">
      <Container className="wrap">
<<<<<<< HEAD
<<<<<<< HEAD
        <SiteHeader />
=======
        <SiteHeader actions={<Button variant="kv-ghost" size="sm" onClick={() => navigate('/account')}>Log in</Button>} />
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
        <SiteHeader />
>>>>>>> e80cfb2 (Frontend is Updated)

        <div className="page-head">
          <h1>Book your vehicle</h1>
          <p>Compare seats, rates and features for every vehicle, then book the one that fits your trip.</p>
        </div>

        <div className="vh-bar">
          <div className="subtabs">
            {FILTERS.map(([key, label]) => (
              <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}</button>
            ))}
          </div>
          <span className="form-note" style={{ margin: 0 }}>Rates are per km, billed on up &amp; down distance.</span>
        </div>

        <div>
          {list.map((v) => (
            <article key={v.id} className={'vcard' + (v.soon ? ' soon' : '')}>
              <div className="vcard-side">
                <div><div className="ico">{v.ico}</div></div>
                <div><div className="vname">{v.name}</div><div className="vsub">{v.sub}</div></div>
                {v.soon ? (
                  <div className="vprice" style={{ fontSize: 15 }}>Rate to be announced</div>
                ) : (
                  <div className="vprice">₹{v.rate} <small>/ km</small></div>
                )}
              </div>
              <div className="vcard-main">
                <p className="vdesc">{v.desc}</p>

                {v.soon ? (
                  <div className="vcard-foot" style={{ borderTop: 'none', paddingTop: 0 }}>
                    <span className="note">Not yet available to book.</span>
                    <Button variant="kv-ghost" disabled style={{ opacity: 0.6, cursor: 'not-allowed' }}>Coming soon</Button>
                  </div>
                ) : (
                  <>
                    <div className="specs">
                      {v.specs.map(([k, val]) => (
                        <div className="spec" key={k}><span>{k}</span><b>{val}</b></div>
                      ))}
                    </div>
                    <div className="vchips">{v.chips.map((c) => <span key={c}>{c}</span>)}</div>
                    <div className="vfares">
                      {v.fares.map(([route, km, fare]) => (
                        <div className="vfare" key={route}>
                          <span className="rt">{route}<br />{km}</span>
                          <b>{fare}</b>
                        </div>
                      ))}
                    </div>
                    <div className="vcard-foot">
                      <span className="note">{v.note}</span>
                      <Button variant="kv-marigold" onClick={() => bookVehicle(v.name)}>{v.cta}</Button>
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="vh-compare">
          <h3>Quick comparison</h3>
          <table className="manifest">
            <thead>
              <tr><th>Vehicle</th><th>Seats</th><th>Rate</th><th>100 km up &amp; down</th><th>Best for</th></tr>
            </thead>
            <tbody>
              <tr><td>🚗 Car</td><td>4</td><td className="amt">₹33 / km</td><td className="amt">₹3,300</td><td>Families, outstation, airport</td></tr>
              <tr><td>🚐 Van</td><td>7–10</td><td className="amt">₹40 / km</td><td className="amt">₹4,000</td><td>Groups, functions, pilgrimages</td></tr>
              <tr><td>🛺 Auto</td><td>3</td><td className="amt">₹20 / km</td><td className="amt">Local only</td><td>Short rides within town</td></tr>
            </tbody>
          </table>
        </div>

        <div className="info-grid">
          <div className="kv-card"><h3>Included in every booking</h3>
            <ul><li>Driver and fuel</li><li>A checked, clean vehicle</li><li>Agent assigned within 2 hours</li><li>Booking confirmation and receipt</li></ul>
          </div>
          <div className="kv-card"><h3>Charged extra, as per actuals</h3>
            <ul><li>Toll fees</li><li>Parking charges</li><li>Inter-state permits, if the route needs one</li></ul>
          </div>
          <div className="kv-card"><h3>How payment works</h3>
            <ul><li>Fare is rate × up &amp; down distance</li><li>Pay a small advance to confirm</li><li>Pay the balance after the trip</li></ul>
          </div>
        </div>
      </Container>
      <Footer />
    </section>
  );
}
