
import React from 'react';
import { Doctor, Facility, InsurancePlan, InsuranceClaim } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Arjun Sharma',
    specialty: 'Cardiologist',
    experience: '12 years',
    rating: 4.9,
    image: 'https://picsum.photos/seed/doctor1/200/200',
    slots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:30 PM']
  },
  {
    id: '2',
    name: 'Dr. Priya Nair',
    specialty: 'Neurologist',
    experience: '15 years',
    rating: 4.8,
    image: 'https://picsum.photos/seed/doctor2/200/200',
    slots: ['11:00 AM', '01:30 PM', '03:00 PM']
  },
  {
    id: '3',
    name: 'Dr. Vikram Malhotra',
    specialty: 'Pediatrician',
    experience: '8 years',
    rating: 5.0,
    image: 'https://picsum.photos/seed/doctor3/200/200',
    slots: ['08:30 AM', '09:45 AM', '02:15 PM']
  },
  {
    id: '4',
    name: 'Dr. Ananya Iyer',
    specialty: 'Dermatologist',
    experience: '10 years',
    rating: 4.7,
    image: 'https://picsum.photos/seed/doctor4/200/200',
    slots: ['10:00 AM', '12:00 PM', '04:00 PM']
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'f1',
    name: 'Apollo Hospital',
    type: 'Multi-specialty Hospital',
    distance: '2.5 km',
    rating: 4.5,
    address: 'Greams Road, Thousand Lights, Chennai'
  },
  {
    id: 'f2',
    name: 'MedPlus Pharmacy',
    type: 'Pharmacy',
    distance: '0.8 km',
    rating: 4.2,
    address: 'MG Road, Bangalore'
  },
  {
    id: 'f3',
    name: 'Fortis Escorts',
    type: 'Emergency Center',
    distance: '5.1 km',
    rating: 4.8,
    address: 'Okhla Road, New Delhi'
  }
];

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: 'p1',
    provider: 'Star Health',
    planName: 'Family Health Optima',
    policyNumber: 'ST-9923-EC',
    coverageLimit: '₹15,00,000',
    expiryDate: 'Jan 15, 2026',
    status: 'Active'
  }
];

export const INSURANCE_CLAIMS: InsuranceClaim[] = [
  {
    id: 'c1',
    title: 'Dental Surgery Reimbursment',
    amount: '₹12,400',
    date: 'Dec 20, 2023',
    status: 'Approved'
  },
  {
    id: 'c2',
    title: 'General Consultation - Apollo',
    amount: '₹1,500',
    date: 'Feb 10, 2024',
    status: 'In Review'
  }
];
