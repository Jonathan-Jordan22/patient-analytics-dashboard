import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Patient, Appointment, TestResult } from '../types';

export const exportPatientsToCSV = (patients: Patient[]) => {
  const headers = ['First Name', 'Last Name', 'Date of Birth', 'Gender', 'Email', 'Phone', 'Address'];
  const rows = patients.map((p) => [
    p.firstName,
    p.lastName,
    new Date(p.dateOfBirth).toLocaleDateString(),
    p.gender,
    p.email,
    p.phone,
    p.address,
  ]);

  downloadCSV('patients', headers, rows);
};

export const exportAppointmentsToCSV = (appointments: Appointment[]) => {
  const headers = ['Patient Name', 'Date', 'Time', 'Type', 'Status', 'Provider', 'Notes'];
  const rows = appointments.map((apt) => [
    apt.patientName,
    new Date(apt.date).toLocaleDateString(),
    apt.time,
    apt.type,
    apt.status,
    apt.provider,
    apt.notes || '',
  ]);

  downloadCSV('appointments', headers, rows);
};

export const exportTestResultsToCSV = (tests: TestResult[]) => {
  const headers = ['Patient Name', 'Test Name', 'Type', 'Date', 'Status', 'Result', 'Normal Range'];
  const rows = tests.map((test) => [
    test.patientName,
    test.testName,
    test.testType,
    new Date(test.date).toLocaleDateString(),
    test.status,
    test.result,
    test.normalRange || '',
  ]);

  downloadCSV('test-results', headers, rows);
};

const downloadCSV = (filename: string, headers: string[], rows: string[][]) => {
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};

export const exportPatientsToPDF = (patients: Patient[]) => {
  const doc = new jsPDF();
  
  doc.setFontSize(16);
  doc.text('Patient List', 14, 15);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 22);

  autoTable(doc, {
    startY: 28,
    head: [['Name', 'DOB', 'Gender', 'Email', 'Phone']],
    body: patients.map((p) => [
      `${p.firstName} ${p.lastName}`,
      new Date(p.dateOfBirth).toLocaleDateString(),
      p.gender,
      p.email,
      p.phone,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [59, 130, 246] },
  });

  doc.save(`patients_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const exportAppointmentsToPDF = (appointments: Appointment[]) => {
  const doc = new jsPDF();
  
  doc.setFontSize(16);
  doc.text('Appointments List', 14, 15);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 22);

  autoTable(doc, {
    startY: 28,
    head: [['Patient', 'Date', 'Time', 'Type', 'Status', 'Provider']],
    body: appointments.map((apt) => [
      apt.patientName,
      new Date(apt.date).toLocaleDateString(),
      apt.time,
      apt.type,
      apt.status,
      apt.provider,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [59, 130, 246] },
  });

  doc.save(`appointments_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const exportTestResultsToPDF = (tests: TestResult[]) => {
  const doc = new jsPDF();
  
  doc.setFontSize(16);
  doc.text('Test Results', 14, 15);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 22);

  autoTable(doc, {
    startY: 28,
    head: [['Patient', 'Test', 'Type', 'Date', 'Status', 'Result']],
    body: tests.map((test) => [
      test.patientName,
      test.testName,
      test.testType,
      new Date(test.date).toLocaleDateString(),
      test.status,
      test.result,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [59, 130, 246] },
  });

  doc.save(`test-results_${new Date().toISOString().split('T')[0]}.pdf`);
};
