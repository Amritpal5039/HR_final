import { z } from 'zod';

export const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  dateOfBirth: z.string().optional().or(z.literal('')),
  gender: z.enum(['male', 'female', 'other', 'prefer_not_to_say']).optional().or(z.literal('')),
  cnic: z.string().optional().or(z.literal('')),
  city: z.string().optional().or(z.literal('')),
  // Qualifications (step 2)
  educationLevel: z.string().optional(),
  fieldOfStudy: z.string().optional(),
  institution: z.string().optional(),
  graduationYear: z.string().optional(),
  yearsExperience: z.number().min(0).optional(),
  skills: z.array(z.string()).optional(),
  currentJobTitle: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal('')),
  coverLetter: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const jobPostSchema = z.object({
  title: z.string().min(3),
  companyId: z.string().min(1, 'Company is required'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  responsibilities: z.array(z.string()).optional(),
  requirements: z.array(z.string()).optional(),
  jobType: z.enum(['full_time', 'part_time', 'contract', 'freelance', 'internship']),
  workMode: z.enum(['onsite', 'remote', 'hybrid']),
  industry: z.string().min(1),
  role: z.string().min(1),
  city: z.string().min(1),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  salaryVisible: z.boolean().optional(),
  experienceMin: z.number().optional(),
  educationLevel: z.string().optional(),
  skills: z.array(z.string()).optional(),
  gender: z.enum(['any', 'male', 'female']).optional().or(z.literal('')),
  isFeatured: z.boolean().optional(),
  isUrgent: z.boolean().optional(),
  expiresAt: z.string().optional(),
});

export const applicationSchema = z.object({
  jobId: z.string().min(1),
  coverLetter: z.string().optional(),
});

export const contactSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  service: z.string().min(1),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  phone: z.string().min(10).optional(),
  city: z.string().optional(),
  bio: z.string().optional(),
  jobTitle: z.string().optional(),
  expectedSalary: z.number().optional(),
  yearsExperience: z.number().optional(),
  skills: z.array(z.string()).optional(),
  linkedinUrl: z.string().url().optional().or(z.literal('')),
  portfolioUrl: z.string().url().optional().or(z.literal('')),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type JobPostInput = z.infer<typeof jobPostSchema>;
export type ApplicationInput = z.infer<typeof applicationSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
