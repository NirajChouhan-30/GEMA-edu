import { z } from 'zod';

export const enquiryCreateSchema = z.object({
  studentName: z
    .string()
    .min(2, 'Student Name must be at least 2 characters'),

  age: z
    .number({
      error: 'Age is required',
    })
    .min(8, 'Minimum age is 8')
    .max(14, 'Maximum age is 14'),

  grade: z
    .string()
    .min(1, 'Grade is required'),

  parentName: z
    .string()
    .min(2, "Parent's Name must be at least 2 characters"),

  email: z
    .string()
    .email('Please provide a valid email'),

  phone: z
    .string()
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),

  address: z
    .string()
    .min(5, 'Address must be at least 5 characters'),
});

export type EnquiryCreateInput = z.infer<
  typeof enquiryCreateSchema
>;