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

## Routes
| Path | Screen |
|---|---|
| `/` | Home |
| `/account` | Login / Register |
| `/vehicles` | Vehicles |
| `/booking` | Book a Vehicle (live fare calculator) |
| `/register-vehicle` | Register Vehicle (live preview + validation) |
| `/receipt` | Receipt |
| `/customer` | Customer Dashboard |
| `/agent` | Agent Dashboard |

## Folder
```
src/
  components/  ProtoBar, SiteHeader, Footer, RouteLine, Field, ScrollToTop
  context/     BookingContext (booking form + fare quote share pannum)
  data/        vehicles.js, dashboard.js (dummy data)
  pages/       8 screens
  styles/      kavi.css
```

## Backend connect panna (next step)
- `vite.config.js` la `/api` -> `http://localhost:5000` proxy already set.
- `// TODO` comments ulla idam (Account.jsx, RegisterVehicle.jsx) la `axios.post('/api/...')` poduga.
- `data/dashboard.js` dummy data ah API response kooda replace pannunga.
- Prototype bar venam na `App.jsx` la `<ProtoBar />` remove pannunga.
