import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Imports
import AdminLayout from './layouts/AdminLayout';
import MyClinic from './pages/admin/MyClinic';
import ClinicUsers from './pages/admin/ClinicUsers';

// Patient Imports
import PatientLayout from './layouts/PatientLayout';
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import AppointmentDetails from './pages/patient/AppointmentDetails';
import MyPrescriptions from './pages/patient/MyPrescriptions';
import MyReports from './pages/patient/MyReports';

// Receptionist Imports
import ReceptionistLayout from './layouts/ReceptionistLayout';
import ManageQueue from './pages/receptionist/ManageQueue';
import TvDisplay from './pages/receptionist/TvDisplay';

// Doctor Imports
import DoctorLayout from './layouts/DoctorLayout';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import AddPrescription from './pages/doctor/AddPrescription';
import AddReport from './pages/doctor/AddReport';

function App() {
  const [authUser, setAuthUser] = useState(null);

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem('token');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login setAuthUser={setAuthUser} />} />
        
        {/* Admin Routes with Layout */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute isAllowed={!!authUser && authUser.role === 'admin'}>
              <AdminLayout authUser={authUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<MyClinic />} />
          <Route path="users" element={<ClinicUsers />} />
        </Route>

        {/* Patient Routes with Layout */}
        <Route 
          path="/patient" 
          element={
            <ProtectedRoute isAllowed={!!authUser && authUser.role === 'patient'}>
              <PatientLayout authUser={authUser} onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        >
          <Route index element={<PatientDashboard />} />
          <Route path="book" element={<BookAppointment />} />
          <Route path="appointments" element={<MyAppointments />} />
          <Route path="appointments/:id" element={<AppointmentDetails />} />
          <Route path="prescriptions" element={<MyPrescriptions />} />
          <Route path="reports" element={<MyReports />} />
        </Route>

        {/* Receptionist Routes with Layout */}
        <Route 
          path="/receptionist" 
          element={
            <ProtectedRoute isAllowed={!!authUser && authUser.role === 'receptionist'}>
               <ReceptionistLayout authUser={authUser} onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        >
          <Route index element={<ManageQueue />} />
          <Route path="tv" element={<TvDisplay />} />
        </Route>

        {/* Doctor Routes with Layout */}
        <Route 
          path="/doctor" 
          element={
            <ProtectedRoute isAllowed={!!authUser && authUser.role === 'doctor'}>
               <DoctorLayout authUser={authUser} onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        >
          <Route index element={<DoctorDashboard />} />
          <Route path="prescription" element={<AddPrescription />} />
          <Route path="report" element={<AddReport />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
