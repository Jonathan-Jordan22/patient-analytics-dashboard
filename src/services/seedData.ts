import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Patient, Appointment, TestResult } from '../types';

// Sample data generators
export const generateSamplePatients = async (count: number = 10) => {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Mary'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const genders: Array<'male' | 'female'> = ['male', 'female'];

  const patients: Omit<Patient, 'id'>[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const gender = genders[Math.floor(Math.random() * genders.length)];
    
    patients.push({
      firstName,
      lastName,
      dateOfBirth: new Date(1950 + Math.floor(Math.random() * 50), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString(),
      gender,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      address: `${Math.floor(Math.random() * 9999) + 1} Main St, City, ST ${Math.floor(Math.random() * 90000) + 10000}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  try {
    const promises = patients.map((patient) =>
      addDoc(collection(db, 'patients'), {
        ...patient,
        createdAt: Timestamp.fromDate(patient.createdAt),
        updatedAt: Timestamp.fromDate(patient.updatedAt),
      })
    );
    await Promise.all(promises);
    console.log(`Successfully added ${count} sample patients`);
  } catch (error) {
    console.error('Error adding sample patients:', error);
    throw error;
  }
};

export const generateSampleAppointments = async (count: number = 20) => {
  const types: Array<'checkup' | 'follow-up' | 'emergency' | 'consultation' | 'procedure'> = 
    ['checkup', 'follow-up', 'emergency', 'consultation', 'procedure'];
  const statuses: Array<'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'> = 
    ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled'];
  const providers = ['Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Brown', 'Dr. Davis'];
  const patientNames = ['John Smith', 'Jane Doe', 'Michael Johnson', 'Sarah Williams', 'David Brown'];

  const appointments: Omit<Appointment, 'id'>[] = [];

  for (let i = 0; i < count; i++) {
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(Math.random() * 30) - 15);
    
    appointments.push({
      patientId: `patient_${Math.floor(Math.random() * 100)}`,
      patientName: patientNames[Math.floor(Math.random() * patientNames.length)],
      date,
      time: `${Math.floor(Math.random() * 12) + 8}:${Math.random() < 0.5 ? '00' : '30'} ${Math.random() < 0.5 ? 'AM' : 'PM'}`,
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      provider: providers[Math.floor(Math.random() * providers.length)],
      notes: Math.random() < 0.5 ? 'Please arrive 15 minutes early' : undefined,
    });
  }

  try {
    const promises = appointments.map((appointment) =>
      addDoc(collection(db, 'appointments'), {
        ...appointment,
        date: Timestamp.fromDate(appointment.date),
      })
    );
    await Promise.all(promises);
    console.log(`Successfully added ${count} sample appointments`);
  } catch (error) {
    console.error('Error adding sample appointments:', error);
    throw error;
  }
};

export const generateSampleTestResults = async (count: number = 15) => {
  const testNames = [
    'Complete Blood Count',
    'Lipid Panel',
    'Metabolic Panel',
    'Thyroid Function',
    'Urinalysis',
    'Chest X-Ray',
    'MRI Scan',
    'CT Scan',
  ];
  const types: Array<'blood' | 'urine' | 'imaging' | 'biopsy' | 'other'> = 
    ['blood', 'urine', 'imaging', 'biopsy', 'other'];
  const statuses: Array<'pending' | 'completed' | 'reviewed'> = 
    ['pending', 'completed', 'reviewed'];
  const patientNames = ['John Smith', 'Jane Doe', 'Michael Johnson', 'Sarah Williams', 'David Brown'];

  const tests: Omit<TestResult, 'id'>[] = [];

  for (let i = 0; i < count; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 60));
    
    tests.push({
      patientId: `patient_${Math.floor(Math.random() * 100)}`,
      patientName: patientNames[Math.floor(Math.random() * patientNames.length)],
      testName: testNames[Math.floor(Math.random() * testNames.length)],
      testType: types[Math.floor(Math.random() * types.length)],
      date,
      result: 'Normal',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      normalRange: '10-50 mg/dL',
      notes: Math.random() < 0.3 ? 'Follow-up recommended' : undefined,
    });
  }

  try {
    const promises = tests.map((test) =>
      addDoc(collection(db, 'testResults'), {
        ...test,
        date: Timestamp.fromDate(test.date),
      })
    );
    await Promise.all(promises);
    console.log(`Successfully added ${count} sample test results`);
  } catch (error) {
    console.error('Error adding sample test results:', error);
    throw error;
  }
};
