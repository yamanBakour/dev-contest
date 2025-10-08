export interface User {
  id: string
  email: string
  name: string
  role: 'doctor' | 'admin'
}

export interface Patient {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  phone: string
  email: string
  address: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  appointmentDate: string
  appointmentTime: string
  status: 'scheduled' | 'completed' | 'cancelled'
  diagnosis?: string
  prescriptionImage?: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface PatientFormData {
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  phone: string
  email: string
  address: string
}

export interface AppointmentFormData {
  patientId: string
  appointmentDate: string
  appointmentTime: string
}