import { Registration } from '../types/Registration';

const STORAGE_KEY = 'ukm_registrations';

export const saveRegistrations = (registrations: Registration[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
};

export const loadRegistrations = (): Registration[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addRegistration = (registration: Omit<Registration, 'id' | 'registrationDate'>): Registration => {
  const registrations = loadRegistrations();
  const newRegistration: Registration = {
    ...registration,
    id: crypto.randomUUID(),
    registrationDate: new Date().toISOString()
  };
  
  const updatedRegistrations = [...registrations, newRegistration];
  saveRegistrations(updatedRegistrations);
  
  return newRegistration;
};