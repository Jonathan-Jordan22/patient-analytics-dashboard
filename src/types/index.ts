export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  email: string;
  phone: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vitals {
  id: string;
  patientId: string;
  timestamp: Date;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  heartRate: number;
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  weight: number;
  height: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: Date;
  time: string;
  type: 'checkup' | 'follow-up' | 'emergency' | 'consultation' | 'procedure';
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  provider: string;
  notes?: string;
}

export interface TestResult {
  id: string;
  patientId: string;
  patientName: string;
  testName: string;
  testType: 'blood' | 'urine' | 'imaging' | 'biopsy' | 'other';
  date: Date;
  result: string;
  status: 'pending' | 'completed' | 'reviewed';
  normalRange?: string;
  notes?: string;
}

export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  pendingTests: number;
  criticalAlerts: number;
}

export type FilterOptions = {
  dateRange?: {
    start: Date;
    end: Date;
  };
  status?: string;
  type?: string;
  searchQuery?: string;
};

export type SortField = 'date' | 'name' | 'status' | 'type';
export type SortOrder = 'asc' | 'desc';
