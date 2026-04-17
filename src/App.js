import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/Home/HomePage';
import SalonsPage from './pages/Salons/SalonsPage';
import SalonDetailPage from './pages/SalonDetail/SalonDetailPage';
import BookingPage from './pages/Booking/BookingPage';
import ConfirmationPage from './pages/Confirmation/ConfirmationPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import LoginPage from './pages/Login/LoginPage';
import { AuthProvider } from './hooks/useAuth';
import { BookingProvider } from './hooks/useBooking';

function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/salons" element={<SalonsPage />} />
              <Route path="/salons/:id" element={<SalonDetailPage />} />
              <Route path="/booking/:id" element={<BookingPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BookingProvider>
    </AuthProvider>
  );
}

export default App;
