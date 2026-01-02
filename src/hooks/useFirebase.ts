import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Patient, Appointment, TestResult } from '../types';

export const usePatients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'patients'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const patientData: Patient[] = [];
        snapshot.forEach((doc) => {
          patientData.push({
            id: doc.id,
            ...doc.data(),
            dateOfBirth: doc.data().dateOfBirth,
            createdAt: doc.data().createdAt?.toDate() || new Date(),
            updatedAt: doc.data().updatedAt?.toDate() || new Date(),
          } as Patient);
        });
        setPatients(patientData);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching patients:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { patients, loading, error };
};

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'appointments'),
      orderBy('date', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const appointmentData: Appointment[] = [];
        snapshot.forEach((doc) => {
          appointmentData.push({
            id: doc.id,
            ...doc.data(),
            date: doc.data().date?.toDate() || new Date(),
          } as Appointment);
        });
        setAppointments(appointmentData);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching appointments:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { appointments, loading, error };
};

export const useTestResults = () => {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'testResults'),
      orderBy('date', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const testData: TestResult[] = [];
        snapshot.forEach((doc) => {
          testData.push({
            id: doc.id,
            ...doc.data(),
            date: doc.data().date?.toDate() || new Date(),
          } as TestResult);
        });
        setTests(testData);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching test results:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { tests, loading, error };
};
