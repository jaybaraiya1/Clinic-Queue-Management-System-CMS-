import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

const PatientLayout = ({ authUser, onLogout }) => {
  const [clinicName, setClinicName] = useState('Student 1 Clinic');

  // In a real app, patients might belong to multiple clinics or fetch their clinic data
  // For this mock, we will just use the default or try to fetch it if the endpoint allows patients
  useEffect(() => {
    const fetchClinic = async () => {
      try {
        const data = await api.getClinic();
        if (data && data.name) setClinicName(data.name);
      } catch (err) {
        // Patients might not have access to GET /admin/clinic, which is fine
        // console.log("Could not fetch clinic name for patient layout:", err.message);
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

export default PatientLayout;
