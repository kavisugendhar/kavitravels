import { useState } from 'react';
import { Container, Button, Form } from 'react-bootstrap';
import SiteHeader from '../components/SiteHeader.jsx';
import Footer from '../components/Footer.jsx';
import Field from '../components/Field.jsx';
import { REGISTER_TYPES } from '../data/vehicles.js';
<<<<<<< HEAD
<<<<<<< HEAD
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
=======
import { useNavigate } from 'react-router-dom';
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
>>>>>>> e80cfb2 (Frontend is Updated)

const FEATURES = ['Phone charging', 'Music system', 'Push-back seats', 'GPS tracker', 'First-aid kit', 'Roof carrier'];
const DOC_KEYS = ['rc', 'ins', 'permit', 'dlicfile'];

const INITIAL = {
  name: '', phone: '', email: '', city: 'Tirunelveli',
  type: 'Car', model: '', reg: '', year: '', colour: '',
  seats: '4', fuel: 'Diesel', ac: 'AC', lug: '2 large bags',
  features: [],
  insexp: '', fc: '', puc: '',
  drives: 'I drive my own vehicle', dname: '', dphone: '', dlic: '', dexp: '',
  rate: '33', area: 'Local and outstation', days: 'Every day', upi: '', notes: '', agree: false,
};

export default function RegisterVehicle() {
  const navigate = useNavigate();
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
  const location = useLocation();
  const { user, saveVehicle } = useAuth();
  const isAgent = user?.role === 'Agent';
  const fromSignup = Boolean(location.state?.fromSignup);

<<<<<<< HEAD
  // Agent signup details inga prefill aagum (name, phone, town + "I drive my own vehicle")
=======
  // Agent signup details are prefilled here (name, phone, town + "I drive my own vehicle")
>>>>>>> e80cfb2 (Frontend is Updated)
  const prefilled = () => ({
    ...INITIAL,
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || INITIAL.city,
    dname: user?.name || '',
    dphone: user?.phone || '',
  });

  const [f, setF] = useState(prefilled);
<<<<<<< HEAD
=======
  const [f, setF] = useState(INITIAL);
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
  const [files, setFiles] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const onFile = (k) => (e) => setFiles((p) => ({ ...p, [k]: e.target.files }));

  const type = REGISTER_TYPES.find((t) => t.name === f.type) || REGISTER_TYPES[0];

  const pickType = (t) =>
    setF((p) => ({
      ...p,
      type: t.name,
      seats: String(t.seats),
      rate: String(t.rate),
      ...(t.name === 'Auto' ? { area: 'Local town only', ac: 'Non-AC', lug: 'Small bags only' } : {}),
    }));

  const onDrives = (e) => {
    const v = e.target.value;
    setF((p) => ({ ...p, drives: v, ...(v.startsWith('I drive') ? { dname: p.name, dphone: p.phone } : {}) }));
  };

  const toggleFeature = (name) =>
    setF((p) => ({
      ...p,
      features: p.features.includes(name) ? p.features.filter((x) => x !== name) : [...p.features, name],
    }));

  const docsDone = DOC_KEYS.filter((k) => files[k] && files[k].length).length;

<<<<<<< HEAD
  // Form onSubmit browser validation pass aana mattum run aagum (required fields)
  const submit = (e) => {
    e.preventDefault();
<<<<<<< HEAD
    // TODO: backend ready aana FormData + axios.post('/kavi/routes/vehicle', formData)
=======
  // Form onSubmit runs only after browser validation passes (required fields)
  const submit = (e) => {
    e.preventDefault();
    // TODO: once the backend is ready, send FormData with axios.post('/kavi/routes/vehicle', formData)
>>>>>>> e80cfb2 (Frontend is Updated)
    if (isAgent) {
      saveVehicle({
        type: f.type,
        model: f.model.trim(),
        reg: f.reg.trim().toUpperCase(),
        seats: f.seats,
        rate: f.rate,
      });
    }
<<<<<<< HEAD
=======
    // TODO: backend ready aana FormData + axios.post('/api/vehicles', formData)
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const reset = () => {
<<<<<<< HEAD
<<<<<<< HEAD
    setF(prefilled());
=======
    setF(INITIAL);
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
    setF(prefilled());
>>>>>>> e80cfb2 (Frontend is Updated)
    setFiles({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<span className="eyebrow">Vehicle owner</span>} />

        <div className="page-head">
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
          {isAgent && !submitted && (
            <span className="eyebrow">
              {fromSignup ? 'Step 2 of 2 · ' : ''}Agent setup
            </span>
          )}
          <h1>Register your vehicle</h1>
          <p>
            {isAgent
              ? `Welcome${user?.name ? ', ' + user.name : ''}! Add your vehicle and documents to start receiving trips. Our team will review them and call you.`
              : 'List your car, van or auto with KAVI Travels. Fill in the details below and our team will review your vehicle and documents.'}
          </p>
<<<<<<< HEAD
=======
          <h1>Register your vehicle</h1>
          <p>List your car, van or auto with KAVI Travels. Fill in the details below and our team will review your vehicle and documents.</p>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
        </div>

        {!submitted ? (
          <form className="booking-grid" onSubmit={submit}>
            <div>
              {/* ---------- Owner ---------- */}
              <div className="kv-card reg-card">
                <h3>Owner details</h3>
                <div className="field-row">
                  <Field id="rv-name" label="Full name" req>
                    <Form.Control id="rv-name" type="text" placeholder="Owner's name" required value={f.name} onChange={set('name')} />
                  </Field>
                  <Field id="rv-phone" label="Mobile number" req>
                    <Form.Control id="rv-phone" type="tel" placeholder="98xxxxxxxx" pattern="[0-9]{10}" required value={f.phone} onChange={set('phone')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-email" label="Email (optional)">
                    <Form.Control id="rv-email" type="email" placeholder="name@example.com" value={f.email} onChange={set('email')} />
                  </Field>
                  <Field id="rv-city" label="Town / area" req>
                    <Form.Control id="rv-city" type="text" required value={f.city} onChange={set('city')} />
                  </Field>
                </div>
              </div>

              {/* ---------- Vehicle ---------- */}
              <div className="kv-card reg-card">
                <h3>Vehicle details</h3>
                <div className="vehicle-pick two">
                  {REGISTER_TYPES.map((t) => (
                    <div key={t.name} className={'vpick' + (f.type === t.name ? ' selected' : '')} onClick={() => pickType(t)}>
                      <div className="ico">{t.ico}</div>
                      <div className="name">{t.name}</div>
                      <div className="rate">{t.label}</div>
                    </div>
                  ))}
                </div>
                <div className="field-row">
                  <Field id="rv-model" label="Make & model" req>
                    <Form.Control id="rv-model" type="text" placeholder="e.g. Maruti Dzire" required value={f.model} onChange={set('model')} />
                  </Field>
                  <Field id="rv-reg" label="Registration number" req>
                    <Form.Control id="rv-reg" type="text" placeholder="TN72 AB 1234" style={{ textTransform: 'uppercase' }} required value={f.reg} onChange={set('reg')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-year" label="Year of manufacture" req>
                    <Form.Control id="rv-year" type="number" min="2000" max="2026" placeholder="2021" required value={f.year} onChange={set('year')} />
                  </Field>
                  <Field id="rv-colour" label="Colour">
                    <Form.Control id="rv-colour" type="text" placeholder="e.g. White" value={f.colour} onChange={set('colour')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-seats" label="Passenger seats" req>
                    <Form.Control id="rv-seats" type="number" min="1" max="60" required value={f.seats} onChange={set('seats')} />
                  </Field>
                  <Field id="rv-fuel" label="Fuel type">
                    <Form.Select id="rv-fuel" value={f.fuel} onChange={set('fuel')}>
                      <option>Diesel</option><option>Petrol</option><option>CNG</option><option>Electric</option>
                    </Form.Select>
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-ac" label="Air conditioning">
                    <Form.Select id="rv-ac" value={f.ac} onChange={set('ac')}>
                      <option>AC</option><option>Non-AC</option>
                    </Form.Select>
                  </Field>
                  <Field id="rv-lug" label="Luggage space">
                    <Form.Select id="rv-lug" value={f.lug} onChange={set('lug')}>
                      <option>2 large bags</option><option>Rear carrier space</option><option>Small bags only</option><option>None</option>
                    </Form.Select>
                  </Field>
                </div>
                <div className="field">
                  <label>Features</label>
                  <div className="chk-row">
                    {FEATURES.map((name) => (
                      <label key={name}>
                        <input type="checkbox" checked={f.features.includes(name)} onChange={() => toggleFeature(name)} /> {name}
                      </label>
                    ))}
                  </div>
                </div>
                <Field id="rv-photos" label="Vehicle photos" req hint="Front, back, sides and interior. Up to 6 photos.">
                  <Form.Control id="rv-photos" type="file" accept="image/*" multiple required onChange={onFile('photos')} />
                </Field>
              </div>

              {/* ---------- Documents ---------- */}
              <div className="kv-card reg-card">
                <h3>Documents</h3>
                <div className="field-row">
                  <Field id="rv-rc" label="RC book" req>
                    <Form.Control id="rv-rc" type="file" accept="image/*,application/pdf" required onChange={onFile('rc')} />
                  </Field>
                  <Field id="rv-ins" label="Insurance copy" req>
                    <Form.Control id="rv-ins" type="file" accept="image/*,application/pdf" required onChange={onFile('ins')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-insexp" label="Insurance valid until" req>
                    <Form.Control id="rv-insexp" type="date" required value={f.insexp} onChange={set('insexp')} />
                  </Field>
                  <Field id="rv-fc" label="Fitness certificate valid until" req>
                    <Form.Control id="rv-fc" type="date" required value={f.fc} onChange={set('fc')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-permit" label="Permit copy" req hint="Tourist or contract carriage permit for cars and vans.">
                    <Form.Control id="rv-permit" type="file" accept="image/*,application/pdf" required onChange={onFile('permit')} />
                  </Field>
                  <Field id="rv-puc" label="Pollution (PUC) valid until">
                    <Form.Control id="rv-puc" type="date" value={f.puc} onChange={set('puc')} />
                  </Field>
                </div>
              </div>

              {/* ---------- Driver ---------- */}
              <div className="kv-card reg-card">
                <h3>Driver</h3>
                <Field id="rv-drives" label="Who will drive?" req>
                  <Form.Select id="rv-drives" value={f.drives} onChange={onDrives}>
                    <option>I drive my own vehicle</option><option>I have a hired driver</option>
                  </Form.Select>
                </Field>
                <div className="field-row">
                  <Field id="rv-dname" label="Driver name" req>
                    <Form.Control id="rv-dname" type="text" placeholder="Driver's full name" required value={f.dname} onChange={set('dname')} />
                  </Field>
                  <Field id="rv-dphone" label="Driver mobile" req>
                    <Form.Control id="rv-dphone" type="tel" placeholder="98xxxxxxxx" pattern="[0-9]{10}" required value={f.dphone} onChange={set('dphone')} />
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-dlic" label="Licence valid until" req>
                    <Form.Control id="rv-dlic" type="date" required value={f.dlic} onChange={set('dlic')} />
                  </Field>
                  <Field id="rv-dexp" label="Years of driving experience">
                    <Form.Control id="rv-dexp" type="number" min="0" max="60" placeholder="5" value={f.dexp} onChange={set('dexp')} />
                  </Field>
                </div>
                <Field id="rv-dlicfile" label="Driving licence copy" req>
                  <Form.Control id="rv-dlicfile" type="file" accept="image/*,application/pdf" required onChange={onFile('dlicfile')} />
                </Field>
              </div>

              {/* ---------- Rates ---------- */}
              <div className="kv-card reg-card">
                <h3>Rates &amp; availability</h3>
                <div className="field-row">
                  <Field id="rv-rate" label="Your rate per km (₹)" req hint={`KAVI Travels rate for ${type.name} is ₹${type.rate} / km.`}>
                    <Form.Control id="rv-rate" type="number" min="1" required value={f.rate} onChange={set('rate')} />
                  </Field>
                  <Field id="rv-area" label="Service area">
                    <Form.Select id="rv-area" value={f.area} onChange={set('area')}>
                      <option>Local and outstation</option><option>Local town only</option><option>Outstation only</option>
                    </Form.Select>
                  </Field>
                </div>
                <div className="field-row">
                  <Field id="rv-days" label="Available">
                    <Form.Select id="rv-days" value={f.days} onChange={set('days')}>
                      <option>Every day</option><option>Weekdays</option><option>Weekends and holidays</option>
                    </Form.Select>
                  </Field>
                  <Field id="rv-upi" label="UPI ID for payouts" req>
                    <Form.Control id="rv-upi" type="text" placeholder="name@upi" required value={f.upi} onChange={set('upi')} />
                  </Field>
                </div>
                <Field id="rv-notes" label="Anything else we should know?">
                  <Form.Control as="textarea" id="rv-notes" placeholder="Special features, preferred routes, driver languages…" value={f.notes} onChange={set('notes')} />
                </Field>
                <div className="chk-row">
                  <label>
                    <input type="checkbox" id="rv-agree" required checked={f.agree} onChange={(e) => setF((p) => ({ ...p, agree: e.target.checked }))} />
                    {' '}I confirm these details and documents are correct <span className="req">*</span>
                  </label>
                </div>
              </div>
            </div>

            {/* ---------- Live preview ---------- */}
            <div className="sticky-ticket">
              <div className="route-ticket">
                <div className="rt-top"><span className="rt-id">Listing preview</span><span className="rt-status pending">Not submitted</span></div>
                <div className="pv-head">
                  <div className="ico">{type.ico}</div>
                  <div>
                    <div className="m">{f.model.trim() || 'Your vehicle'}</div>
                    <div className="n">{f.reg.trim().toUpperCase() || 'TN00 XX 0000'}</div>
                  </div>
                </div>
                <div className="pv-line"><span>Type</span><b>{type.name}</b></div>
                <div className="pv-line"><span>Seats</span><b>{f.seats || '—'}</b></div>
                <div className="pv-line"><span>Fuel · AC</span><b>{f.fuel} · {f.ac}</b></div>
                <div className="pv-line"><span>Rate</span><b>{f.rate ? '₹' + f.rate + ' / km' : '—'}</b></div>
                <div className="pv-line"><span>Driver</span><b>{f.dname.trim() || '—'}</b></div>
                <div className="pv-line"><span>Documents uploaded</span><b>{docsDone} of {DOC_KEYS.length}</b></div>
              </div>
              <Button type="submit" variant="kv-marigold" className="w-100" style={{ marginTop: 14 }}>Submit for review</Button>
              <p className="form-note" style={{ textAlign: 'center' }}>
                Fields marked * are required. We'll review your documents and contact you on your mobile number.
              </p>
            </div>
          </form>
        ) : (
          <div className="kv-card reg-success" style={{ margin: '26px 0 60px' }}>
            <div className="ok">✓</div>
            <h2>Vehicle submitted</h2>
            <p>
              Thanks, {f.name.trim()}! We received {f.model.trim()} ({f.reg.trim().toUpperCase()}). Our team will check your documents and call you on {f.phone.trim()}.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="kv-ghost" onClick={reset}>Register another vehicle</Button>
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              {isAgent ? (
                <Button variant="kv-primary" onClick={() => navigate('/agent')}>Go to agent dashboard →</Button>
              ) : (
                <Button variant="kv-primary" onClick={() => navigate('/')}>Back to home</Button>
              )}
<<<<<<< HEAD
=======
              <Button variant="kv-primary" onClick={() => navigate('/')}>Back to home</Button>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
            </div>
          </div>
        )}
      </Container>
      <Footer />
    </section>
  );
}
