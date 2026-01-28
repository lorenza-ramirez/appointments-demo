import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

/**
 * AppointmentDetailsPage - Displays details for a specific appointment
 * Reads appointmentId from URL params and provides navigation back
 */
export default function AppointmentDetailsPage() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();

  return (
    <div style={{ minHeight: '100vh', background: '#fff', padding: 24 }}>
      <button 
        onClick={() => navigate(-1)}
        style={{ 
          padding: '8px 16px',
          cursor: 'pointer',
          border: '1px solid #ccc',
          borderRadius: 4,
          background: '#fff'
        }}
      >
        ← Back
      </button>
      <h1 style={{ marginTop: 16 }}>Appointment Details</h1>
      <p style={{ marginTop: 8, color: '#666' }}>
        Appointment ID: <strong>{appointmentId}</strong>
      </p>
    </div>
  );
}
