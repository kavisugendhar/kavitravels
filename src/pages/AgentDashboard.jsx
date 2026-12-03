import { useState } from 'react';
import { Container } from 'react-bootstrap';
import SiteHeader from '../components/SiteHeader.jsx';
import { AGENT_TRIPS } from '../data/dashboard.js';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

export default function AgentDashboard() {
  const [filter, setFilter] = useState('all');
  const rows = AGENT_TRIPS.filter((t) => filter === 'all' || t.status === filter);

  return (
    <section className="screen">
      <Container className="wrap">
        <SiteHeader actions={<span className="eyebrow">Agent dashboard</span>} />

        <div className="dash-shell">
          <div className="dash-top">
            <div className="profile-card">
              <div className="avatar">RK</div>
              <h3>Ravi Kumar</h3>
              <div className="role">Agent · Since Jan 2025</div>
              <div className="meta">
                <div><span>Vehicle</span><b>Van</b></div>
                <div><span>Reg. no.</span><b>TN72 AB 1234</b></div>
                <div><span>Rating</span><b>4.8 ★</b></div>
              </div>
            </div>

            <div>
              <div className="stat-row" style={{ marginBottom: 14 }}>
                <div className="stat-card"><div className="label">Trips this month</div><div className="value">11</div><div className="delta">3 upcoming</div></div>
                <div className="stat-card"><div className="label">Monthly earnings</div><div className="value" style={{ fontSize: 22 }}>₹34,200</div><div className="delta">↑ 12% vs last month</div></div>
                <div className="stat-card"><div className="label">Completed trips</div><div className="value">8</div><div className="delta">This month</div></div>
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
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
