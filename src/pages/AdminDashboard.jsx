import { useState } from 'react';
import { Container, Form } from 'react-bootstrap';
import SiteHeader from '../components/SiteHeader.jsx';
import { useAuth, ROLES } from '../context/AuthContext.jsx';
import { useTrips } from '../context/TripsContext.jsx';
import { fmtINR, fmtDate, bookingBadge, isUpcoming, collected, VEHICLE_ICO } from '../utils.js';

const TABS = [['overview', 'Overview'], ['bookings', 'All bookings'], ['agents', 'Agents'], ['customers', 'Customers']];
const VSTATUS = { approved: 'confirmed', pending: 'pending', rejected: 'cancelled' };

<<<<<<< HEAD
// Admin - ellam: ella bookings, agents (approve/reject + assign), customers, revenue
=======
// Admin - everything: all bookings, agents (approve/reject + assign), customers, revenue
>>>>>>> e80cfb2 (Frontend is Updated)
export default function AdminDashboard() {
  const { users, setVehicleStatus } = useAuth();
  const { bookings, assignAgent, complete, cancel } = useTrips();
  const [tab, setTab] = useState('overview');
  const [bFilter, setBFilter] = useState('all');

  const agents = users.filter((u) => u.role === ROLES.AGENT);
  const customers = users.filter((u) => u.role === ROLES.CUSTOMER);
  const approvedAgents = agents.filter((a) => a.vehicle?.status === 'approved');
  const pendingAgents = agents.filter((a) => a.vehicle && a.vehicle.status === 'pending');
  const agentName = (phone) => users.find((u) => u.phone === phone)?.name || '—';

  const revenue = bookings.reduce((s, b) => s + collected(b), 0);
  const unassigned = bookings.filter((b) => b.advancePaid && !b.agentPhone && isUpcoming(b));
  const BFILTERS = [['all', 'All'], ['pending', 'Advance due'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['cancelled', 'Cancelled']];
  const shown = bookings.filter((b) => bFilter === 'all' || b.status === bFilter);

  const BookingsTable = ({ rows, manage }) => (
    <table className="manifest">
      <thead>
        <tr>
          <th>ID</th><th>Customer</th><th>Route</th><th>Date</th><th>Fare</th><th>Status</th><th>Agent</th>{manage && <th></th>}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && <tr><td colSpan={manage ? 8 : 7} style={{ textAlign: 'center', padding: 24 }}>No bookings in this view.</td></tr>}
        {rows.map((b) => {
          const badge = bookingBadge(b);
          const eligible = approvedAgents.filter((a) => a.vehicle.type === b.vehicle);
          const open = isUpcoming(b) && b.advancePaid;
          return (
            <tr key={b.id}>
              <td className="amt">{b.id}</td>
              <td>{b.customerName}<div className="sub">{b.customerPhone}</div></td>
              <td>{VEHICLE_ICO[b.vehicle]} {b.from} → {b.to}<div className="sub">{b.dist} km</div></td>
              <td>{fmtDate(b.date, b.time)}</td>
              <td className="amt">{fmtINR(b.total)}<div className="sub">Adv {fmtINR(b.advance)}{b.advancePaid ? ' ✓' : ''}</div></td>
              <td><span className={'kv-badge ' + badge.cls}>{badge.text}</span></td>
              <td>
                {manage && open ? (
                  <Form.Select size="sm" value={b.agentPhone || ''} onChange={(e) => assignAgent(b.id, e.target.value)} style={{ minWidth: 150 }}>
                    <option value="">Unassigned</option>
                    {eligible.map((a) => <option key={a.phone} value={a.phone}>{a.name} ({a.vehicle.type})</option>)}
                  </Form.Select>
                ) : agentName(b.agentPhone)}
              </td>
              {manage && (
                <td style={{ whiteSpace: 'nowrap' }}>
                  {open && <button className="mini-btn" onClick={() => complete(b.id)}>Complete</button>}{' '}
                  {isUpcoming(b) && <button className="mini-btn danger" onClick={() => cancel(b.id)}>Cancel</button>}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<span className="eyebrow">Admin dashboard</span>} />

        <div className="dash-shell">
          <div className="list-head" style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 18 }}>KAVI Travels · Control panel</h3>
            <div className="subtabs">
              {TABS.map(([key, label]) => (
                <button key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}>
                  {label}{key === 'agents' && pendingAgents.length > 0 ? ` (${pendingAgents.length})` : ''}
                </button>
              ))}
            </div>
          </div>

          {tab === 'overview' && (
            <>
              <div className="stat-row" style={{ marginBottom: 14 }}>
                <div className="stat-card"><div className="label">Total bookings</div><div className="value">{bookings.length}</div><div className="delta">{bookings.filter(isUpcoming).length} upcoming</div></div>
                <div className="stat-card"><div className="label">Revenue collected</div><div className="value" style={{ fontSize: 22 }}>{fmtINR(revenue)}</div><div className="delta">Advances + completed trips</div></div>
                <div className="stat-card"><div className="label">Needs an agent</div><div className="value">{unassigned.length}</div><div className="delta">Paid, not assigned</div></div>
              </div>
              <div className="stat-row" style={{ marginBottom: 24 }}>
                <div className="stat-card"><div className="label">Customers</div><div className="value">{customers.length}</div><div className="delta">Registered</div></div>
                <div className="stat-card"><div className="label">Active agents</div><div className="value">{approvedAgents.length}</div><div className="delta">of {agents.length} registered</div></div>
                <div className="stat-card"><div className="label">Vehicles to review</div><div className="value">{pendingAgents.length}</div><div className="delta">Awaiting approval</div></div>
              </div>
              <div className="list-head"><h3 style={{ fontSize: 15 }}>Recent bookings</h3></div>
              <BookingsTable rows={bookings.slice(0, 6)} manage={false} />
            </>
          )}

          {tab === 'bookings' && (
            <>
              <div className="list-head">
                <h3 style={{ fontSize: 15 }}>All bookings ({shown.length})</h3>
                <div className="subtabs">
                  {BFILTERS.map(([key, label]) => (
                    <button key={key} className={bFilter === key ? 'active' : ''} onClick={() => setBFilter(key)}>{label}</button>
                  ))}
                </div>
              </div>
              <BookingsTable rows={shown} manage />
            </>
          )}

          {tab === 'agents' && (
            <>
              <div className="list-head"><h3 style={{ fontSize: 15 }}>Agents &amp; vehicles ({agents.length})</h3></div>
              <table className="manifest">
                <thead><tr><th>Agent</th><th>Vehicle</th><th>Reg. no.</th><th>Trips</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {agents.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>No agents registered yet.</td></tr>}
                  {agents.map((a) => {
                    const st = a.vehicle?.status;
                    const trips = bookings.filter((b) => b.agentPhone === a.phone && b.status !== 'cancelled').length;
                    return (
                      <tr key={a.phone}>
                        <td>{a.name}<div className="sub">{a.phone} · {a.city}</div></td>
                        <td>{a.vehicle ? `${VEHICLE_ICO[a.vehicle.type] || ''} ${a.vehicle.type} · ${a.vehicle.model || ''}` : '—'}</td>
                        <td className="amt">{a.vehicle?.reg || '—'}</td>
                        <td className="amt">{trips}</td>
                        <td>{a.vehicle ? <span className={'kv-badge ' + VSTATUS[st]}>{st}</span> : <span className="kv-badge pending">No vehicle</span>}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>
                          {a.vehicle && st !== 'approved' && <button className="mini-btn" onClick={() => setVehicleStatus(a.phone, 'approved')}>Approve</button>}{' '}
                          {a.vehicle && st !== 'rejected' && <button className="mini-btn danger" onClick={() => setVehicleStatus(a.phone, 'rejected')}>Reject</button>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}

          {tab === 'customers' && (
            <>
              <div className="list-head"><h3 style={{ fontSize: 15 }}>Customers ({customers.length})</h3></div>
              <table className="manifest">
                <thead><tr><th>Customer</th><th>Home town</th><th>Joined</th><th>Bookings</th><th>Spent</th></tr></thead>
                <tbody>
                  {customers.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>No customers registered yet.</td></tr>}
                  {customers.map((c) => {
                    const mine = bookings.filter((b) => b.customerPhone === c.phone);
                    return (
                      <tr key={c.phone}>
                        <td>{c.name}<div className="sub">{c.phone}</div></td>
                        <td>{c.city}</td>
                        <td>{fmtDate(c.createdAt)}</td>
                        <td className="amt">{mine.length}</td>
                        <td className="amt">{fmtINR(mine.reduce((s, b) => s + collected(b), 0))}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
