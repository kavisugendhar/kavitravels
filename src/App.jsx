import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Account from './pages/Account.jsx';
import Vehicles from './pages/Vehicles.jsx';
import Booking from './pages/Booking.jsx';
import RegisterVehicle from './pages/RegisterVehicle.jsx';
import Receipt from './pages/Receipt.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import AgentDashboard from './pages/AgentDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import PayButton from './components/PayButton.jsx';
import { ROLES } from './context/AuthContext.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/vehicles" element={<Vehicles />} />

        {/* Customer only */}
        <Route path="/booking" element={<ProtectedRoute roles={[ROLES.CUSTOMER]}><Booking /></ProtectedRoute>} />
        <Route path="/receipt" element={<ProtectedRoute roles={[ROLES.CUSTOMER]}><Receipt /></ProtectedRoute>} />
        <Route path="/customer" element={<ProtectedRoute roles={[ROLES.CUSTOMER]}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/payment" element={<ProtectedRoute roles={[ROLES.CUSTOMER]}><PayButton /></ProtectedRoute>} />

        {/* Agent only */}
        <Route path="/register-vehicle" element={<ProtectedRoute roles={[ROLES.AGENT]} signupRole={ROLES.AGENT}><RegisterVehicle /></ProtectedRoute>} />
        <Route path="/agent" element={<ProtectedRoute roles={[ROLES.AGENT]}><AgentDashboard /></ProtectedRoute>} />

        {/* Admin only */}
        <Route path="/admin" element={<ProtectedRoute roles={[ROLES.ADMIN]}><AdminDashboard /></ProtectedRoute>} />

        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
