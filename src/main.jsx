import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
<<<<<<< HEAD
import './styles/kavi.css'; // Bootstrap kku APPURAM load aaganum (override panna)
import App from './App.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
<<<<<<< HEAD
import { AuthProvider } from './context/AuthContext.jsx';
import { TripsProvider } from './context/TripsContext.jsx';
=======
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
import './styles/kavi.css'; // Must load AFTER Bootstrap (so it can override it)
import App from './App.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TripsProvider } from './context/TripsContext.jsx';
>>>>>>> e80cfb2 (Frontend is Updated)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e80cfb2 (Frontend is Updated)
      <AuthProvider>
        <TripsProvider>
          <BookingProvider>
            <App />
          </BookingProvider>
        </TripsProvider>
      </AuthProvider>
<<<<<<< HEAD
=======
      <BookingProvider>
        <App />
      </BookingProvider>
>>>>>>> 52f45f789734da59c340df872b08657f12c04121
=======
>>>>>>> e80cfb2 (Frontend is Updated)
    </BrowserRouter>
  </React.StrictMode>
);
