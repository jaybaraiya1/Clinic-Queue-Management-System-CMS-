import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

const ReceptionistLayout = ({ authUser, onLogout }) => {
  const [clinicName, setClinicName] = useState('Student 1 Clinic');

  useEffect(() => {
    const fetchClinic = async () => {
      try {
        // We reuse the admin GET /clinic endpoint if receptionists have access
        // Otherwise this fails silently and keeps the fallback name
        const data = await api.getClinic();
        if (data && data.name) setClinicName(data.name);
      } catch (err) {
        // Fallback or ignore
      }
    };
    
    if (authUser?.token) {
      fetchClinic();
    }
  }, [authUser]);

  return (
    <div className="layout-container" style={{ minHeight: '100vh', width: '100vw', backgroundColor: '#f5f7f6', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Navbar 
        clinicName={clinicName} 
        role={authUser?.role} 
        onLogout={onLogout} 
      />
      
      <main style={{ width: '100%', maxWidth: '1280px', padding: '2rem', boxSizing: 'border-box', flex: 1, color: '#333' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default ReceptionistLayout;
