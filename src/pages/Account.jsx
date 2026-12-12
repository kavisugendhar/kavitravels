import { useState } from 'react';
import { Container, Button, Form } from 'react-bootstrap';
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import Field from '../components/Field.jsx';
import { useAuth, homePathFor, ROLES } from '../context/AuthContext.jsx';

const SIGNUP_ROLES = [
  { key: ROLES.CUSTOMER, ico: '🧳', name: 'Customer', label: 'Book rides' },
  { key: ROLES.AGENT, ico: '🧑‍✈️', name: 'Agent', label: 'Drive & earn' },
];

<<<<<<< HEAD
// login ku apram "from" page ku povom - aana antha role ku allowed na mattum
=======
// After login, go back to the "from" page - but only if this role is allowed there
>>>>>>> e80cfb2 (Frontend is Updated)
const FROM_ROLE = { '/booking': ROLES.CUSTOMER, '/register-vehicle': ROLES.AGENT };

const DEMO = [
  ['Admin', '9000000000', 'admin123'],
  ['Customer', '9876543210', 'customer123'],
  ['Agent', '9876500001', 'agent123'],
];

export default function Account() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login: doLogin, register: doRegister } = useAuth();
  const st = location.state || {};
  const [tab, setTab] = useState(st.tab || 'login');
  const [login, setLogin] = useState({ phone: '', pass: '' });
  const [reg, setReg] = useState({ role: st.role || ROLES.CUSTOMER, name: '', phone: '', city: 'Tirunelveli', pass: '' });
  const [error, setError] = useState('');

  const isAgent = reg.role === ROLES.AGENT;

  const goAfterAuth = (u, extra) => {
    const wanted = st.from && FROM_ROLE[st.from] === u.role && (u.role !== ROLES.AGENT || !u.vehicle || st.from === '/register-vehicle');
    navigate(wanted ? st.from : homePathFor(u), extra);
  };

  // Already logged in -> own dashboard
  if (user) return <Navigate to={homePathFor(user)} replace />;

<<<<<<< HEAD
  // TODO: backend ready aana inga axios.post('/api/auth/login', login) panunga
=======
  // TODO: once the backend is ready, call axios.post('/api/auth/login', login) here
>>>>>>> e80cfb2 (Frontend is Updated)
  const handleLogin = () => {
    setError('');
    if (!/^[0-9]{10}$/.test(login.phone) || !login.pass) {
      setError('Enter a valid 10-digit mobile number and your password.');
      return;
    }
    const res = doLogin(login.phone, login.pass);
    if (!res.ok) { setError(res.error); return; }
    goAfterAuth(res.user);
  };

<<<<<<< HEAD
  // TODO: backend ready aana inga axios.post('/api/auth/register', reg) panunga
=======
  // TODO: once the backend is ready, call axios.post('/api/auth/register', reg) here
>>>>>>> e80cfb2 (Frontend is Updated)
  const handleRegister = () => {
    setError('');
    if (!reg.name.trim() || !/^[0-9]{10}$/.test(reg.phone) || reg.pass.length < 6) {
      setError('Enter your name, a valid 10-digit mobile number and a password of at least 6 characters.');
      return;
    }
    const res = doRegister(reg);
    if (!res.ok) { setError(res.error); return; }
    // Agent -> vehicle register page. Customer -> own dashboard.
    goAfterAuth(res.user, { state: { fromSignup: true } });
  };

  const onKey = (fn) => (e) => { if (e.key === 'Enter') fn(); };
<<<<<<< HEAD
=======
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import Field from '../components/Field.jsx';

export default function Account() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [login, setLogin] = useState({ phone: '', pass: '' });
  const [reg, setReg] = useState({ name: '', phone: '', city: 'Tirunelveli', pass: '' });

  // TODO: backend ready aana inga axios.post('/api/auth/login', login) panunga
  const goDash = () => navigate('/customer');
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader />

        <div className="account-shell">
          <div className="account-art">
            <div className="road"></div>
            <div className="content">
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              <span className="eyebrow" style={{ color: 'var(--marigold)' }}>
                {tab === 'register' && isAgent ? 'Agent account' : 'Customer account'}
              </span>
              {tab === 'register' && isAgent ? (
                <>
                  <h2>Drive with us.<br />Earn on every trip.</h2>
                  <p>Create your agent account, then register your car, van or auto right away so we can start assigning trips to you.</p>
                </>
              ) : (
                <>
                  <h2>One account.<br />Every trip you book.</h2>
                  <p>Save your details once, then book cars, vans and autos in a couple of taps — and always know where a booking stands.</p>
                </>
              )}
<<<<<<< HEAD
=======
              <span className="eyebrow" style={{ color: 'var(--marigold)' }}>Customer account</span>
              <h2>One account.<br />Every trip you book.</h2>
              <p>Save your details once, then book cars, vans and autos in a couple of taps — and always know where a booking stands.</p>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
            </div>
            <div className="account-quote">“Booked our Kanyakumari trip in five minutes, advance paid, done.” — S. Meena, Tirunelveli</div>
          </div>

          <div className="account-form">
            <div className="tabbar">
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              <button className={tab === 'login' ? 'active' : ''} onClick={() => { setTab('login'); setError(''); }}>Log in</button>
              <button className={tab === 'register' ? 'active' : ''} onClick={() => { setTab('register'); setError(''); }}>Register</button>
            </div>

            {st.from && !error && (
              <div className="alert alert-warning py-2" style={{ fontSize: 13 }}>Please log in to continue.</div>
            )}
            {error && <div className="alert alert-danger py-2" role="alert" style={{ fontSize: 13 }}>{error}</div>}

<<<<<<< HEAD
=======
              <button className={tab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>Log in</button>
              <button className={tab === 'register' ? 'active' : ''} onClick={() => setTab('register')}>Register</button>
            </div>

>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
            {tab === 'login' ? (
              <div>
                <Field id="li-phone" label="Mobile number">
                  <Form.Control id="li-phone" type="tel" placeholder="98xxxxxxxx" value={login.phone}
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                    onChange={(e) => setLogin({ ...login, phone: e.target.value })} onKeyDown={onKey(handleLogin)} />
                </Field>
                <Field id="li-pass" label="Password">
                  <Form.Control id="li-pass" type="password" placeholder="••••••••" value={login.pass}
                    onChange={(e) => setLogin({ ...login, pass: e.target.value })} onKeyDown={onKey(handleLogin)} />
                </Field>
                <Button variant="kv-primary" className="w-100" onClick={handleLogin}>Log in</Button>
                <p className="form-note">
                  New to KAVI Travels?{' '}
                  <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); setTab('register'); setError(''); }}>Create an account</a>
                </p>

<<<<<<< HEAD
                {/* DEMO ONLY - production la intha block ah remove pannunga */}
=======
                {/* DEMO ONLY - remove this block in production */}
>>>>>>> e80cfb2 (Frontend is Updated)
                <div className="demo-box">
                  <b>Demo logins (click to fill)</b>
                  {DEMO.map(([role, phone, pass]) => (
                    <button key={role} type="button" onClick={() => { setLogin({ phone, pass }); setError(''); }}>
                      {role} · {phone} / {pass}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="field">
                  <label>I want to join as</label>
                  <div className="vehicle-pick two">
                    {SIGNUP_ROLES.map((r) => (
                      <div key={r.key} className={'vpick' + (reg.role === r.key ? ' selected' : '')}
                        onClick={() => setReg({ ...reg, role: r.key })}>
                        <div className="ico">{r.ico}</div>
                        <div className="name">{r.name}</div>
                        <div className="rate">{r.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

<<<<<<< HEAD
=======
                    onChange={(e) => setLogin({ ...login, phone: e.target.value })} />
                </Field>
                <Field id="li-pass" label="Password">
                  <Form.Control id="li-pass" type="password" placeholder="••••••••" value={login.pass}
                    onChange={(e) => setLogin({ ...login, pass: e.target.value })} />
                </Field>
                <Button variant="kv-primary" className="w-100" onClick={goDash}>Log in</Button>
                <p className="form-note">
                  New to KAVI Travels?{' '}
                  <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); setTab('register'); }}>Create an account</a>
                </p>
              </div>
            ) : (
              <div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                <Field id="re-name" label="Full name">
                  <Form.Control id="re-name" type="text" placeholder="Your name" value={reg.name}
                    onChange={(e) => setReg({ ...reg, name: e.target.value })} />
                </Field>
                <div className="field-row">
                  <Field id="re-phone" label="Mobile number">
                    <Form.Control id="re-phone" type="tel" placeholder="98xxxxxxxx" value={reg.phone}
                      onChange={(e) => setReg({ ...reg, phone: e.target.value })} />
                  </Field>
                  <Field id="re-city" label="Home town">
                    <Form.Control id="re-city" type="text" value={reg.city}
                      onChange={(e) => setReg({ ...reg, city: e.target.value })} />
                  </Field>
                </div>
                <Field id="re-pass" label="Create password">
                  <Form.Control id="re-pass" type="password" placeholder="••••••••" value={reg.pass}
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                    onChange={(e) => setReg({ ...reg, pass: e.target.value })} onKeyDown={onKey(handleRegister)} />
                </Field>
                <Button variant="kv-primary" className="w-100" onClick={handleRegister}>
                  {isAgent ? 'Create account & register vehicle →' : 'Create account'}
                </Button>
                {isAgent && (
                  <p className="form-note">Next step: add your vehicle and documents so you can start receiving trips.</p>
                )}
                <p className="form-note">
                  Already registered?{' '}
                  <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); setTab('login'); setError(''); }}>Log in instead</a>
<<<<<<< HEAD
=======
                    onChange={(e) => setReg({ ...reg, pass: e.target.value })} />
                </Field>
                <Button variant="kv-primary" className="w-100" onClick={goDash}>Create account</Button>
                <p className="form-note">
                  Already registered?{' '}
                  <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); setTab('login'); }}>Log in instead</a>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
