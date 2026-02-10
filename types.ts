
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  avatar?: string;
  points?: number;
  level?: number;
}

export interface MoodLog {
  id: string;
  mood: 'Excellent' | 'Good' | 'Neutral' | 'Stressed' | 'Anxious';
  timestamp: Date;
  note?: string;
}

// ... existing interfaces ...

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  image: string;
  slots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled' | 'live';
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

export interface HealthReport {
  id: string;
  title: string;
  date: string;
  type: string;
  url: string;
  analysis?: string;
}

export interface VitalLog {
  id: string;
  type: 'BP' | 'Glucose' | 'Oxygen' | 'Weight';
  value: string;
  unit: string;
  date: string;
}

export interface NutritionLog {
  water: number; // in ml
  calories: number;
  protein: number;
  steps: number;
  date: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  lastCheckup: string;
  bloodType: string;
}

export interface Facility {
  id: string;
  name: string;
  type: string;
  distance: string;
  rating: number;
  address: string;
}

export interface InsurancePlan {
  id: string;
  provider: string;
  planName: string;
  policyNumber: string;
  coverageLimit: string;
  expiryDate: string;
  status: 'Active' | 'Pending' | 'Expired';
}

export interface InsuranceClaim {
  id: string;
  title: string;
  amount: string;
  date: string;
  status: 'Approved' | 'In Review' | 'Rejected';
}
