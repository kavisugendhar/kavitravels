import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const ROLES = { CUSTOMER: 'Customer', AGENT: 'Agent', ADMIN: 'Admin' };

const USERS_KEY = 'kavi_users';
const SESSION_KEY = 'kavi_session'; // logged-in phone number

/*
<<<<<<< HEAD
  DEMO ONLY: backend illama frontend mattum run aagurathunaala users browser localStorage la irukku.
  Backend ready aana: users DB la, password bcrypt hash, login -> JWT token. Appo indha file la
  register/login/logout mattum axios calls ah maathunga.
=======
  DEMO ONLY: since only the frontend runs (no backend), users are stored in browser localStorage.
  Once the backend is ready: users go in the DB, passwords are bcrypt-hashed, login returns a JWT.
  Then only register/login/logout in this file need to be switched to axios calls.
>>>>>>> e80cfb2 (Frontend is Updated)
*/
const hashPass = (s) => {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
};

<<<<<<< HEAD
// Demo accounts (first run la auto-create aagum)
=======
// Demo accounts (auto-created on first run)
>>>>>>> e80cfb2 (Frontend is Updated)
const SEED_USERS = [
  { name: 'KAVI Admin', phone: '9000000000', city: 'Tirunelveli', role: ROLES.ADMIN, pass: 'admin123' },
  { name: 'Meena S.', phone: '9876543210', city: 'Tirunelveli', role: ROLES.CUSTOMER, pass: 'customer123' },
  { name: 'Arun P.', phone: '9876543211', city: 'Tirunelveli', role: ROLES.CUSTOMER, pass: 'customer123' },
  { name: 'Deepa V.', phone: '9876543212', city: 'Nanguneri', role: ROLES.CUSTOMER, pass: 'customer123' },
  { name: 'Ravi Kumar', phone: '9876500001', city: 'Tirunelveli', role: ROLES.AGENT, pass: 'agent123',
    vehicle: { type: 'Van', model: 'Force Traveller', reg: 'TN72 AB 1234', seats: '10', rate: '40', status: 'approved' } },
  { name: 'Karthik M.', phone: '9876500002', city: 'Palayamkottai', role: ROLES.AGENT, pass: 'agent123',
    vehicle: { type: 'Car', model: 'Swift Dzire', reg: 'TN72 CD 5678', seats: '4', rate: '33', status: 'approved' } },
  { name: 'Selvam R.', phone: '9876500003', city: 'Tirunelveli', role: ROLES.AGENT, pass: 'agent123',
    vehicle: { type: 'Auto', model: 'Bajaj RE', reg: 'TN72 EF 9012', seats: '3', rate: '20', status: 'pending' } },
].map(({ pass, ...u }) => ({ ...u, passHash: hashPass(pass), createdAt: '2026-11-01' }));

const loadUsers = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(USERS_KEY));
    if (Array.isArray(raw) && raw.length) return raw;
  } catch { /* ignore */ }
  try { localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS)); } catch { /* ignore */ }
  return SEED_USERS;
};

const loadSession = () => {
  try { return localStorage.getItem(SESSION_KEY); } catch { return null; }
};

<<<<<<< HEAD
// Role -> enga poganum
=======
// Role -> where to send the user
>>>>>>> e80cfb2 (Frontend is Updated)
export const homePathFor = (user) => {
  if (!user) return '/account';
  if (user.role === ROLES.ADMIN) return '/admin';
  if (user.role === ROLES.AGENT) return user.vehicle ? '/agent' : '/register-vehicle';
  return '/customer';
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [phone, setPhone] = useState(loadSession);

  const persistUsers = (next) => {
    setUsers(next);
    try { localStorage.setItem(USERS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const persistSession = (p) => {
    setPhone(p);
    try {
      if (p) localStorage.setItem(SESSION_KEY, p);
      else localStorage.removeItem(SESSION_KEY);
    } catch { /* ignore */ }
  };

<<<<<<< HEAD
  // current user always users list la irundhu - admin approve pannina udane refresh aagum
=======
  // current user is always derived from the users list - so an admin approval refreshes it immediately
>>>>>>> e80cfb2 (Frontend is Updated)
  const user = useMemo(() => users.find((u) => u.phone === phone) || null, [users, phone]);

  const register = ({ role, name, phone: ph, city, pass }) => {
    if (role !== ROLES.CUSTOMER && role !== ROLES.AGENT) return { ok: false, error: 'Invalid account type.' };
    if (users.some((u) => u.phone === ph)) {
      return { ok: false, error: 'This mobile number is already registered. Please log in.' };
    }
    const u = {
      name: name.trim(), phone: ph, city: city.trim() || 'Tirunelveli', role,
      passHash: hashPass(pass), createdAt: new Date().toISOString().slice(0, 10),
    };
    persistUsers([...users, u]);
    persistSession(u.phone);
    return { ok: true, user: u };
  };

  const login = (ph, pass) => {
    const u = users.find((x) => x.phone === ph);
    if (!u || u.passHash !== hashPass(pass)) {
      return { ok: false, error: 'Mobile number or password is incorrect.' };
    }
    persistSession(u.phone);
    return { ok: true, user: u };
  };

  const logout = () => persistSession(null);

<<<<<<< HEAD
  // Agent vehicle submit -> admin review varaikum 'pending'
=======
  // Agent vehicle submit -> stays 'pending' until admin review
>>>>>>> e80cfb2 (Frontend is Updated)
  const saveVehicle = (vehicle) => {
    if (!user) return;
    persistUsers(users.map((u) => (u.phone === user.phone ? { ...u, vehicle: { ...vehicle, status: 'pending' } } : u)));
  };

  // Admin only: agent vehicle approve / reject
  const setVehicleStatus = (agentPhone, status) => {
    if (user?.role !== ROLES.ADMIN) return;
    persistUsers(users.map((u) => (u.phone === agentPhone && u.vehicle ? { ...u, vehicle: { ...u.vehicle, status } } : u)));
  };

  return (
    <AuthContext.Provider value={{ user, users, register, login, logout, saveVehicle, setVehicleStatus }}>
      {children}
    </AuthContext.Provider>
  );
}
