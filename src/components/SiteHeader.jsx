<<<<<<< HEAD
<<<<<<< HEAD
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth, homePathFor } from '../context/AuthContext.jsx';
=======
import { useNavigate } from 'react-router-dom';
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth, homePathFor } from '../context/AuthContext.jsx';
>>>>>>> e80cfb2 (Frontend is Updated)

const CAR_PATH =
  'M3 16h18M6 16v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3l2-5h14l2 5v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2';

// full = Home page header (wheels + subtitle, not clickable)
export default function SiteHeader({ full = false, actions = null }) {
  const navigate = useNavigate();
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
  const { user, logout } = useAuth();
  const brandProps = full ? {} : { style: { cursor: 'pointer' }, onClick: () => navigate('/') };

  const doLogout = () => {
    logout();
    navigate('/');
  };

<<<<<<< HEAD
=======
  const brandProps = full ? {} : { style: { cursor: 'pointer' }, onClick: () => navigate('/') };
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
  return (
    <header className="sitehead">
      <div className="brand" {...brandProps}>
        <div className="brand-mark">
          <svg viewBox="0 0 24 24" fill="none">
            <path d={CAR_PATH} stroke="#F1EEE4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            {full && (
              <>
                <circle cx="7.5" cy="16.5" r="1.4" fill="#F1EEE4" />
                <circle cx="16.5" cy="16.5" r="1.4" fill="#F1EEE4" />
              </>
            )}
          </svg>
        </div>
        <div>
          <div className="brand-name">KAVI <span>TRAVELS</span></div>
          {full && <div className="brand-sub">Tirunelveli · Cars · Vans · Autos</div>}
        </div>
      </div>
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)

      <div className="actions">
        {actions}
        {user ? (
          <>
            <span className="user-chip" title={user.role}>
              {user.name.split(' ')[0]} <small>{user.role}</small>
            </span>
            <Button variant="kv-ghost" size="sm" onClick={() => navigate(homePathFor(user))}>My dashboard</Button>
            <Button variant="kv-ghost" size="sm" onClick={doLogout}>Log out</Button>
          </>
        ) : (
          <Button variant="kv-ghost" size="sm" onClick={() => navigate('/account')}>Log in</Button>
        )}
      </div>
<<<<<<< HEAD
=======
      {actions && <div className="actions">{actions}</div>}
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
    </header>
  );
}
