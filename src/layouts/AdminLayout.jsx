import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

const AdminLayout = ({ authUser, onLogout }) => {
  const [clinicName, setClinicName] = useState('');

  useEffect(() => {
    // Optionally fetch clinic info to display in navbar
    const fetchClinic = async () => {
      try {
        const data = await api.getClinic();
        setClinicName(data.name || 'Student 1 Clinic'); // fallback
      } catch (err) {
        console.error("Failed to load clinic for navbar", err);
        setClinicName('Student 1 Clinic'); // mock fallback
      }
    };
    
    if (authUser?.token) {
      fetchClinic();
    } else {
      setClinicName('Student 1 Clinic'); // Fallback for ui dev without backend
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

export default AdminLayout;
