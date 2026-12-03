import { useLocation, useNavigate } from 'react-router-dom';

const SCREENS = [
  ['/', 'Home'],
  ['/account', 'Login / Register'],
  ['/vehicles', 'Vehicles'],
  ['/booking', 'Book a Vehicle'],
  ['/register-vehicle', 'Register Vehicle'],
  ['/receipt', 'Receipt'],
  ['/customer', 'Customer Dashboard'],
  ['/agent', 'Agent Dashboard'],
];

export default function ProtoBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <div className="protobar">
      <span className="tag">Prototype</span>
      <nav>
        {SCREENS.map(([path, label]) => (
          <button
            key={path}
            className={pathname === path ? 'active' : ''}
            onClick={() => navigate(path)}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
