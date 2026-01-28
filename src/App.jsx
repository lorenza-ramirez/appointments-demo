import React from 'react';
import { FiltersProvider } from './contexts/FiltersContext';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppointmentsPage from './pages/AppointmentsPage';
import AppointmentDetailsPage from './pages/AppointmentDetailsPage';

export default function App() {
  return (
    <FiltersProvider>
      <Routes>
        <Route path="/" element={<AppointmentsPage />} />
        <Route path="/appointments/:appointmentId" element={<AppointmentDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </FiltersProvider>
  );
}
