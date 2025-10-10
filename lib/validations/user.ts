import { z } from 'zod';

export const userFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.email(),
  phone: z.string().optional(),
  website: z.string().optional()
});

export type UserFormData = z.infer<typeof userFormSchema>;
