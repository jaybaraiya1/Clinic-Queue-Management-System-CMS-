const BASE_URL = 'https://cmsback.sampaarsh.cloud';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const api = {
  // Auth
  login: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
  },

  // Admin
  getClinic: async () => {
    const response = await fetch(`${BASE_URL}/admin/clinic`, {
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch clinic info');
    return response.json();
  },

  getUsers: async () => {
    const response = await fetch(`${BASE_URL}/admin/users`, {
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  createUser: async (userData) => {
    const response = await fetch(`${BASE_URL}/admin/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Failed to create user');
    return response.json();
  },

  // Patient - Appointments
  bookAppointment: async (appointmentData) => {
    const response = await fetch(`${BASE_URL}/appointments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(appointmentData)
    });
    if (!response.ok) throw new Error('Failed to book appointment');
    return response.json();
  },

  getMyAppointments: async () => {
    const response = await fetch(`${BASE_URL}/appointments/my`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch appointments');
    return response.json();
  },

  getAppointmentDetails: async (id) => {
    const response = await fetch(`${BASE_URL}/appointments/${id}`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch appointment details');
    return response.json();
  },

  // Patient - Prescriptions & Reports
  getMyPrescriptions: async () => {
    const response = await fetch(`${BASE_URL}/prescriptions/my`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch prescriptions');
    return response.json();
  },

  getMyReports: async () => {
    const response = await fetch(`${BASE_URL}/reports/my`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch reports');
    return response.json();
  },

  // Receptionist
  getDailyQueue: async (date) => {
    // Let's assume the API might take a date parameter, or defaults to today
    const url = date ? `${BASE_URL}/queue?date=${date}` : `${BASE_URL}/queue`;
    const response = await fetch(url, {
      headers: getHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch queue');
    return response.json();
  },

  updateQueueStatus: async (id, statusData) => {
    const response = await fetch(`${BASE_URL}/queue/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(statusData),
    });
    if (!response.ok) throw new Error('Failed to update status');
    return response.json();
  },

  // Doctor
  getDoctorQueue: async () => {
    const response = await fetch(`${BASE_URL}/doctor/queue`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch doctor queue');
    return response.json();
  },

  createPrescription: async (prescriptionData) => {
    // API requires appointmentId in the path, extract it and don't send it in the body if it's not needed, but typically it depends on the exact endpoint requirement. Let's remove from body just in case, or leave it. The path is needed.
    const { appointmentId, ...restData } = prescriptionData;
    const response = await fetch(`${BASE_URL}/prescriptions/${appointmentId}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(prescriptionData) // keeping original body just in case
    });
    if (!response.ok) throw new Error('Failed to create prescription');
    return response.json();
  },

  createReport: async (reportData) => {
    const { appointmentId, ...restData } = reportData;
    const response = await fetch(`${BASE_URL}/reports/${appointmentId}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(reportData)
    });
    if (!response.ok) throw new Error('Failed to create report');
    return response.json();
  }
};
