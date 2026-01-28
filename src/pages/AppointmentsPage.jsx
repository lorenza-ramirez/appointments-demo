import React from 'react';
import AppointmentsTableContent from '../components/AppointmentsTable';

/**
 * AppointmentsPage - Main page rendering the appointments table
 * Wraps the table with the same styling as the original App.jsx implementation
 */
export default function AppointmentsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <AppointmentsTableContent />
    </div>
  );
}
