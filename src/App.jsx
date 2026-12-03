import { Routes, Route } from 'react-router-dom';
import ProtoBar from './components/ProtoBar.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Account from './pages/Account.jsx';
import Vehicles from './pages/Vehicles.jsx';
import Booking from './pages/Booking.jsx';
import RegisterVehicle from './pages/RegisterVehicle.jsx';
import Receipt from './pages/Receipt.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import AgentDashboard from './pages/AgentDashboard.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      {/* Prototype bar - production ku poga pothu intha line ah remove pannidunga */}
      <ProtoBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/register-vehicle" element={<RegisterVehicle />} />
        <Route path="/receipt" element={<Receipt />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/agent" element={<AgentDashboard />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
