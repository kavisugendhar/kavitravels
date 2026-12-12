import { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
import { useAuth } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import { fmtINR, fmtDate, VEHICLE_ICO, bookingBadge, isUpcoming, collected, initialsOf } from '../utils.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

<<<<<<< HEAD
// Customer - own bookings mattum (customerPhone === user.phone)
=======
// Customer - only their own bookings (customerPhone === user.phone)
>>>>>>> e80cfb2 (Frontend is Updated)
export default function CustomerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { bookings, payAdvance, cancel } = useTrips();
  const [filter, setFilter] = useState('all');

  const mine = bookings.filter((b) => b.customerPhone === user.phone);
  const list = mine.filter((b) => filter === 'all' || (filter === 'upcoming' ? isUpcoming(b) : b.status === 'completed'));
  const upcoming = mine.filter(isUpcoming);
  const nextTrip = [...upcoming].sort((a, b) => a.date.localeCompare(b.date))[0];
  const spent = mine.reduce((s, b) => s + collected(b), 0);
<<<<<<< HEAD
=======
import { CUSTOMER_BOOKINGS } from '../data/dashboard.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const list = CUSTOMER_BOOKINGS.filter((b) => filter === 'all' || b.status === filter);
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<Button variant="kv-marigold" size="sm" onClick={() => navigate('/booking')}>+ New booking</Button>} />

        <div className="dash-shell">
          <div className="dash-top">
            <div className="profile-card">
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              <div className="avatar">{initialsOf(user.name)}</div>
              <h3>{user.name}</h3>
              <div className="role">Customer · Since {fmtDate(user.createdAt)}</div>
              <div className="meta">
                <div><span>Mobile</span><b>{user.phone}</b></div>
                <div><span>Home town</span><b>{user.city}</b></div>
                <div><span>Total trips</span><b>{mine.filter((b) => b.status !== 'cancelled').length}</b></div>
              </div>
<<<<<<< HEAD
=======
              <div className="avatar">SM</div>
              <h3>Meena S.</h3>
              <div className="role">Customer since Feb 2026</div>
              <div className="meta">
                <div><span>Mobile</span><b>98xxx 41207</b></div>
                <div><span>Home town</span><b>Tirunelveli</b></div>
                <div><span>Total trips</span><b>7</b></div>
              </div>
              <Button variant="kv-ghost" size="sm" className="w-100" style={{ marginTop: 14 }}>Edit profile</Button>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
            </div>

            <div>
              <div className="stat-row" style={{ marginBottom: 14 }}>
<<<<<<< HEAD
<<<<<<< HEAD
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">{upcoming.length}</div><div className="delta">{nextTrip ? `Next: ${fmtDate(nextTrip.date)}` : 'Nothing booked'}</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">{mine.filter((b) => b.status === 'completed').length}</div><div className="delta">All time</div></div>
                <div className="stat-card"><div className="label">Total spent</div><div className="value" style={{ fontSize: 22 }}>{fmtINR(spent)}</div><div className="delta">Across all bookings</div></div>
=======
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">2</div><div className="delta">Next: 04 Sep</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">5</div><div className="delta">Since Feb 2026</div></div>
                <div className="stat-card"><div className="label">Total spent</div><div className="value" style={{ fontSize: 22 }}>₹48,600</div><div className="delta">Across all bookings</div></div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">{upcoming.length}</div><div className="delta">{nextTrip ? `Next: ${fmtDate(nextTrip.date)}` : 'Nothing booked'}</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">{mine.filter((b) => b.status === 'completed').length}</div><div className="delta">All time</div></div>
                <div className="stat-card"><div className="label">Total spent</div><div className="value" style={{ fontSize: 22 }}>{fmtINR(spent)}</div><div className="delta">Across all bookings</div></div>
>>>>>>> e80cfb2 (Frontend is Updated)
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
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                {list.length === 0 && (
                  <div className="empty-box">
                    No bookings here yet.{' '}
                    <a href="#" className="link-accent" onClick={(e) => { e.preventDefault(); navigate('/booking'); }}>Book your first ride →</a>
                  </div>
                )}
                {list.map((b) => {
                  const badge = bookingBadge(b);
                  return (
                    <div className="booking-stub" key={b.id}>
                      <div className="stub-vehicle">{VEHICLE_ICO[b.vehicle]}</div>
                      <div className="stub-route">
                        <div className="r">{b.from} → {b.to}</div>
                        <div className="d">{b.id} · {b.dist} km · {b.vehicle}</div>
                      </div>
                      <div className="stub-date">{fmtDate(b.date, b.time)}</div>
                      <div><span className={'kv-badge ' + badge.cls}>{badge.text}</span></div>
                      <div className="stub-amt">
                        {b.status === 'cancelled' ? '—' : b.advancePaid ? `${fmtINR(b.advance)} paid` : '₹0 paid'}
                        <span className="bal">
                          {b.status === 'completed' ? 'Fully paid'
                            : b.status === 'cancelled' ? 'Cancelled'
                            : b.advancePaid ? `${fmtINR(b.total - b.advance)} due` : `Pay ${fmtINR(b.advance)} to confirm`}
                        </span>
                        {b.status === 'pending' && (
                          <span className="stub-actions">
                            <button onClick={() => payAdvance(b.id)}>Pay advance</button>
                            <button className="danger" onClick={() => cancel(b.id)}>Cancel</button>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
<<<<<<< HEAD
=======
                {list.map((b) => (
                  <div className="booking-stub" key={b.meta}>
                    <div className="stub-vehicle">{b.ico}</div>
                    <div className="stub-route"><div className="r">{b.route}</div><div className="d">{b.meta}</div></div>
                    <div className="stub-date">{b.date}</div>
                    <div><span className={'kv-badge ' + b.badge}>{b.badgeText}</span></div>
                    <div className="stub-amt">{b.paid}<span className="bal">{b.bal}</span></div>
                  </div>
                ))}
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
