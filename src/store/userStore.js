import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Mock DB to store users in memory across page navigations & reloads
// (acting as a fallback when the real API isn't running)
export const useUserStore = create(
  persist(
    (set) => ({
      users: [
        { id: 1, name: 'recp3', email: 'recp3@gmail.com', password: 'password123', role: 'Patient', phone: '—' },
        { id: 2, name: 'recp1', email: 'recp1@gmail.com', password: 'password123', role: 'Receptionist', phone: '—' }
      ],
      addUser: (user) => set((state) => ({ 
        users: [...state.users, { ...user, id: Date.now() }] 
      })),
    }),
    {
      name: 'clinic-mock-users-storage', // unique name for localStorage key
    }
  )
);
