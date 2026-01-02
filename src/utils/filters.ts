import type { Appointment, TestResult, Patient } from '../types';

export const filterAndSortAppointments = (
  appointments: Appointment[],
  searchQuery: string,
  statusFilter: string,
  typeFilter: string,
  sortBy: string,
  sortOrder: 'asc' | 'desc'
): Appointment[] => {
  let filtered = [...appointments];

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (apt) =>
        apt.patientName.toLowerCase().includes(query) ||
        apt.provider.toLowerCase().includes(query)
    );
  }

  // Apply status filter
  if (statusFilter !== 'all') {
    filtered = filtered.filter((apt) => apt.status === statusFilter);
  }

  // Apply type filter
  if (typeFilter !== 'all') {
    filtered = filtered.filter((apt) => apt.type === typeFilter);
  }

  // Apply sorting
  filtered.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'name':
        comparison = a.patientName.localeCompare(b.patientName);
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
      default:
        comparison = 0;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return filtered;
};

export const filterAndSortTests = (
  tests: TestResult[],
  searchQuery: string,
  statusFilter: string,
  typeFilter: string,
  sortBy: string,
  sortOrder: 'asc' | 'desc'
): TestResult[] => {
  let filtered = [...tests];

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (test) =>
        test.patientName.toLowerCase().includes(query) ||
        test.testName.toLowerCase().includes(query)
    );
  }

  // Apply status filter
  if (statusFilter !== 'all') {
    filtered = filtered.filter((test) => test.status === statusFilter);
  }

  // Apply type filter
  if (typeFilter !== 'all') {
    filtered = filtered.filter((test) => test.testType === typeFilter);
  }

  // Apply sorting
  filtered.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'name':
        comparison = a.patientName.localeCompare(b.patientName);
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
      default:
        comparison = 0;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return filtered;
};

export const filterAndSortPatients = (
  patients: Patient[],
  searchQuery: string,
  sortBy: string,
  sortOrder: 'asc' | 'desc'
): Patient[] => {
  let filtered = [...patients];

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (patient) =>
        patient.firstName.toLowerCase().includes(query) ||
        patient.lastName.toLowerCase().includes(query) ||
        patient.email.toLowerCase().includes(query)
    );
  }

  // Apply sorting
  filtered.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'name':
        comparison = `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`
        );
        break;
      case 'date':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      default:
        comparison = 0;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return filtered;
};
