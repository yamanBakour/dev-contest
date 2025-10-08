import { z } from 'zod'

// Common validation schemas
export const nameSchema = z.string()
  .min(2, 'Must be at least 2 characters')
  .max(50, 'Must be less than 50 characters')
  .regex(/^[a-zA-Z\s]*$/, 'Only letters and spaces allowed')

export const emailSchema = z.string()
  .email('Invalid email address')
  .min(1, 'Email is required')

export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character')

export const phoneSchema = z.string()
  .min(10, 'Phone number must be at least 10 digits')
  .regex(/^[+]?[0-9\s\-()]*$/, 'Invalid phone number format')

export const ageSchema = z.number()
  .min(0, 'Age cannot be negative')
  .max(120, 'Please enter a valid age')

export const requiredString = z.string().min(1, 'This field is required')

export const imageSchema = z.instanceof(File)
  .refine((file) => file.size <= 5 * 1024 * 1024, 'File size must be less than 5MB')
  .refine((file) => 
    ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'].includes(file.type), 
    'Only JPEG, PNG, GIF, and WebP images are allowed'
  )

export const videoSchema = z.instanceof(File)
  .refine((file) => file.size <= 50 * 1024 * 1024, 'File size must be less than 50MB')
  .refine((file) => 
    ['video/mp4', 'video/mkv', 'video/avi', 'video/mov', 'video/webm'].includes(file.type), 
    'Only MP4, MKV, AVI, MOV, and WebM videos are allowed'
  )

export const descriptionSchema = z.string()
  .min(10, 'Description must be at least 10 characters')
  .max(1000, 'Description must be less than 1000 characters')

// Common form field props
export interface BaseFormFieldProps {
  name: string
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  className?: string
}