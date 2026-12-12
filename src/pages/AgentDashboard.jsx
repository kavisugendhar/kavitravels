import { useState } from 'react';
import { Container } from 'react-bootstrap';
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { fmtINR, fmtDate, bookingBadge, isUpcoming, initialsOf } from '../utils.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];
const VSTATUS = {
  approved: ['Vehicle approved', 'confirmed'],
  pending: ['Vehicle under review', 'pending'],
  rejected: ['Vehicle rejected', 'cancelled'],
};

<<<<<<< HEAD
// Agent - admin ivangaluku assign panna trips mattum (agentPhone === user.phone)
=======
// Agent - only the trips the admin assigned to them (agentPhone === user.phone)
>>>>>>> e80cfb2 (Frontend is Updated)
export default function AgentDashboard() {
  const { user } = useAuth();
  const { bookings, complete } = useTrips();
  const [filter, setFilter] = useState('all');

<<<<<<< HEAD
  // Vehicle register pannala na force panrom
=======
  // If no vehicle is registered yet, force the agent to register one
>>>>>>> e80cfb2 (Frontend is Updated)
  if (!user.vehicle) return <Navigate to="/register-vehicle" replace />;

  const vs = user.vehicle.status || 'pending';
  const approved = vs === 'approved';
  const mine = bookings.filter((b) => b.agentPhone === user.phone && b.status !== 'cancelled');
  const rows = mine.filter((b) => filter === 'all' || (filter === 'upcoming' ? isUpcoming(b) : b.status === 'completed'));
  const done = mine.filter((b) => b.status === 'completed');
  const upcoming = mine.filter(isUpcoming);
  const earnings = done.reduce((s, b) => s + b.total, 0);
<<<<<<< HEAD
=======
import SiteHeader from '../components/SiteHeader.jsx';
import { AGENT_TRIPS } from '../data/dashboard.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

export default function AgentDashboard() {
  const [filter, setFilter] = useState('all');
  const rows = AGENT_TRIPS.filter((t) => filter === 'all' || t.status === filter);
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<span className="eyebrow">Agent dashboard</span>} />

        <div className="dash-shell">
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
          {!approved && (
            <div className={'alert py-2 ' + (vs === 'rejected' ? 'alert-danger' : 'alert-warning')} style={{ fontSize: 13.5 }}>
              {vs === 'rejected'
                ? 'Your vehicle was not approved. Please contact KAVI Travels or register again with correct documents.'
                : 'Your vehicle is under review. Once admin approves it, trips will be assigned to you.'}
            </div>
          )}

          <div className="dash-top">
            <div className="profile-card">
              <div className="avatar">{initialsOf(user.name)}</div>
              <h3>{user.name}</h3>
              <div className="role"><span className={'kv-badge ' + VSTATUS[vs][1]}>{VSTATUS[vs][0]}</span></div>
              <div className="meta">
                <div><span>Mobile</span><b>{user.phone}</b></div>
                <div><span>Vehicle</span><b>{user.vehicle.type}</b></div>
                <div><span>Model</span><b>{user.vehicle.model || '—'}</b></div>
                <div><span>Reg. no.</span><b>{user.vehicle.reg}</b></div>
<<<<<<< HEAD
=======
          <div className="dash-top">
            <div className="profile-card">
              <div className="avatar">RK</div>
              <h3>Ravi Kumar</h3>
              <div className="role">Agent · Since Jan 2025</div>
              <div className="meta">
                <div><span>Vehicle</span><b>Van</b></div>
                <div><span>Reg. no.</span><b>TN72 AB 1234</b></div>
                <div><span>Rating</span><b>4.8 ★</b></div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
              </div>
            </div>

            <div>
              <div className="stat-row" style={{ marginBottom: 14 }}>
<<<<<<< HEAD
<<<<<<< HEAD
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">{upcoming.length}</div><div className="delta">{upcoming.length ? 'Assigned to you' : 'No trips yet'}</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">{done.length}</div><div className="delta">All time</div></div>
                <div className="stat-card"><div className="label">Earnings</div><div className="value" style={{ fontSize: 22 }}>{fmtINR(earnings)}</div><div className="delta">From completed trips</div></div>
=======
                <div className="stat-card"><div className="label">Trips this month</div><div className="value">11</div><div className="delta">3 upcoming</div></div>
                <div className="stat-card"><div className="label">Monthly earnings</div><div className="value" style={{ fontSize: 22 }}>₹34,200</div><div className="delta">↑ 12% vs last month</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">8</div><div className="delta">This month</div></div>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
                <div className="stat-card"><div className="label">Upcoming trips</div><div className="value">{upcoming.length}</div><div className="delta">{upcoming.length ? 'Assigned to you' : 'No trips yet'}</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">{done.length}</div><div className="delta">All time</div></div>
                <div className="stat-card"><div className="label">Earnings</div><div className="value" style={{ fontSize: 22 }}>{fmtINR(earnings)}</div><div className="delta">From completed trips</div></div>
>>>>>>> e80cfb2 (Frontend is Updated)
              </div>

              <div className="list-head">
                <h3 style={{ fontSize: 15 }}>Assigned trips</h3>
                <div className="subtabs">
                  {TABS.map(([key, label]) => (
                    <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}</button>
                  ))}
                </div>
              </div>

              <table className="manifest">
                <thead>
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                  <tr><th>Date</th><th>Customer</th><th>Route</th><th>Distance</th><th>Fare</th><th>Status</th><th></th></tr>
                </thead>
                <tbody>
                  {rows.length === 0 && (
                    <tr><td colSpan={7} style={{ textAlign: 'center', padding: 24 }}>
                      {approved ? 'No trips in this view.' : 'No trips assigned yet. Once your vehicle is approved, trips will show up here.'}
                    </td></tr>
                  )}
                  {rows.map((b) => {
                    const badge = bookingBadge(b);
                    return (
                      <tr key={b.id}>
                        <td>{fmtDate(b.date, b.time)}</td>
                        <td>{b.customerName}<div className="sub">{b.customerPhone}</div></td>
                        <td>{b.from} → {b.to}</td>
                        <td className="amt">{b.dist} km</td>
                        <td className="amt">{fmtINR(b.total)}</td>
                        <td><span className={'kv-badge ' + badge.cls}>{badge.text}</span></td>
                        <td>{b.status === 'confirmed' && <button className="mini-btn" onClick={() => complete(b.id)}>Mark completed</button>}</td>
                      </tr>
                    );
                  })}
<<<<<<< HEAD
=======
                  <tr><th>Date</th><th>Customer</th><th>Route</th><th>Distance</th><th>Fare</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {rows.map((t) => (
                    <tr key={t.date + t.customer}>
                      <td>{t.date}</td>
                      <td>{t.customer}</td>
                      <td>{t.route}</td>
                      <td className="amt">{t.dist}</td>
                      <td className="amt">{t.fare}</td>
                      <td><span className={'kv-badge ' + t.badge}>{t.badgeText}</span></td>
                    </tr>
                  ))}
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
