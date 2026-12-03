import { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import { CUSTOMER_BOOKINGS } from '../data/dashboard.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const list = CUSTOMER_BOOKINGS.filter((b) => filter === 'all' || b.status === filter);

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<Button variant="kv-marigold" size="sm" onClick={() => navigate('/booking')}>+ New booking</Button>} />

        <div className="dash-shell">
          <div className="dash-top">
            <div className="profile-card">
              <div className="avatar">SM</div>
              <h3>Meena S.</h3>
              <div className="role">Customer since Feb 2026</div>
              <div className="meta">
                <div><span>Mobile</span><b>98xxx 41207</b></div>
                <div><span>Home town</span><b>Tirunelveli</b></div>
                <div><span>Total trips</span><b>7</b></div>
              </div>
              <Button variant="kv-ghost" size="sm" className="w-100" style={{ marginTop: 14 }}>Edit profile</Button>
            </div>

            <div>
              <div className="stat-row" style={{ marginBottom: 14 }}>
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">2</div><div className="delta">Next: 04 Sep</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">5</div><div className="delta">Since Feb 2026</div></div>
                <div className="stat-card"><div className="label">Total spent</div><div className="value" style={{ fontSize: 22 }}>₹48,600</div><div className="delta">Across all bookings</div></div>
              </div>

              <div className="list-head">
                <h3 style={{ fontSize: 15 }}>My bookings</h3>
                <div className="subtabs">
                  {TABS.map(([key, label]) => (
                    <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}</button>
                  ))}
                </div>
              </div>

              <div>
                {list.map((b) => (
                  <div className="booking-stub" key={b.meta}>
                    <div className="stub-vehicle">{b.ico}</div>
                    <div className="stub-route"><div className="r">{b.route}</div><div className="d">{b.meta}</div></div>
                    <div className="stub-date">{b.date}</div>
                    <div><span className={'kv-badge ' + b.badge}>{b.badgeText}</span></div>
                    <div className="stub-amt">{b.paid}<span className="bal">{b.bal}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
