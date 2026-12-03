import { useState } from 'react';
import { Container, Button, Form } from 'react-bootstrap';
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

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader />

        <div className="account-shell">
          <div className="account-art">
            <div className="road"></div>
            <div className="content">
              <span className="eyebrow" style={{ color: 'var(--marigold)' }}>Customer account</span>
              <h2>One account.<br />Every trip you book.</h2>
              <p>Save your details once, then book cars, vans and autos in a couple of taps — and always know where a booking stands.</p>
            </div>
            <div className="account-quote">“Booked our Kanyakumari trip in five minutes, advance paid, done.” — S. Meena, Tirunelveli</div>
          </div>

          <div className="account-form">
            <div className="tabbar">
              <button className={tab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>Log in</button>
              <button className={tab === 'register' ? 'active' : ''} onClick={() => setTab('register')}>Register</button>
            </div>

            {tab === 'login' ? (
              <div>
                <Field id="li-phone" label="Mobile number">
                  <Form.Control id="li-phone" type="tel" placeholder="98xxxxxxxx" value={login.phone}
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
                    onChange={(e) => setReg({ ...reg, pass: e.target.value })} />
                </Field>
                <Button variant="kv-primary" className="w-100" onClick={goDash}>Create account</Button>
                <p className="form-note">
                  Already registered?{' '}
                  <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); setTab('login'); }}>Log in instead</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
