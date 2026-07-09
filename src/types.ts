/**
 * Types and interfaces for the Clevora Mental Health Services platform.
 */

export interface Counselor {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  bio: string;
  rating: number;
  image: string;
  availability: string[];
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  concern: string;
  date: string;
  timeSlot: string;
  counselorId: string;
  counselorName: string;
  createdAt: string;
}

export interface GratitudeEntry {
  id: string;
  items: string[];
  date: string;
}

export interface AssessmentResult {
  resilienceScore: number;
  primaryConcern: string;
  recommendations: string[];
  matchedCounselorId: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
