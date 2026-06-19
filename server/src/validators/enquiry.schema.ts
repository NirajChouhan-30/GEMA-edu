import { z } from 'zod';

export const enquiryCreateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please provide a valid email'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
});

export type EnquiryCreateInput = z.infer<typeof enquiryCreateSchema>;
