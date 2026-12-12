# KAVI Travels - React + Bootstrap Frontend (MERN)

`final_Kavi_Travels.html` prototype oda exact UI, React (Vite) + Bootstrap 5 la.

## Run panna
```bash
npm install
npm run dev        # http://localhost:5173
```

## Stack
- React 18 + Vite
- react-router-dom (8 screens = 8 routes)
- Bootstrap 5 + react-bootstrap (Container, Button, Form.Control, Form.Select)
- `src/styles/kavi.css` - original design (colors, fonts, ticket look) - Bootstrap kku apram load aagum

## Roles & Login (frontend demo)
| Role | Epdi aaguvaanga | Login ku apram | Enna paakalam |
|---|---|---|---|
| Customer | Register -> Customer | `/customer` | Own bookings mattum, new booking, advance pay, cancel |
| Agent | Register -> Agent -> vehicle register | `/agent` | Admin assign panna trips mattum, vehicle approval status, mark completed |
| Admin | Seeded account (register la illa) | `/admin` | Ellam: all bookings, agent assign, agent approve/reject, customers, revenue |

Role ku match aagatha page open panna -> avanga own dashboard ku redirect. Login pannala na `/account`.

### Demo logins
- Admin: `9000000000` / `admin123`
- Customer: `9876543210` / `customer123`
- Agent (approved): `9876500001` / `agent123`
- Agent (approval pending): `9876500003` / `agent123`

Data browser localStorage la (`kavi_users`, `kavi_session`, `kavi_bookings`). Reset panna DevTools -> Application -> Local Storage clear pannunga.

## Routes
| Path | Access |
|---|---|
| `/`, `/account`, `/vehicles` | Public |
| `/booking`, `/receipt`, `/customer`, `/payment` | Customer |
| `/register-vehicle`, `/agent` | Agent |
| `/admin` | Admin |

## Folder
```
src/
  components/  SiteHeader, ProtectedRoute, Footer, RouteLine, Field, ScrollToTop
  context/     AuthContext (users, login, roles), TripsContext (bookings), BookingContext (fare form)
  data/        vehicles.js
  pages/       Home, Account, Vehicles, Booking, Receipt, RegisterVehicle, Customer/Agent/Admin dashboards
  styles/      kavi.css
```

## Backend connect panna (next step)
- `vite.config.js` la `/api` -> `http://localhost:5000` proxy already set.
- `// TODO` comments ulla idam (Account.jsx, RegisterVehicle.jsx) la `axios.post('/api/...')` poduga.
- `AuthContext.jsx` la register/login ah API ku maathunga (password bcrypt + JWT backend la).
- `TripsContext.jsx` bookings ah API response kooda replace pannunga.
- Account.jsx la "Demo logins" block ah production la remove pannunga.
