import React from 'react';
import { FiltersProvider } from './contexts/FiltersContext';
import AppointmentsTable from './components/AppointmentsTable';

export default function App() {
  return (
    <FiltersProvider>
      <div style={{ minHeight: '100vh', background: '#fff' }}>
        <AppointmentsTable />
      </div>
    </FiltersProvider>
  );
}


