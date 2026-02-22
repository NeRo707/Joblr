import { z } from "zod";

// Roles used across the app
export const Roles = z.enum(["CANDIDATE", "EMPLOYER", "ADMIN"]);

export const ProfileSchema = z.object({
  id: z.number(),
  bio: z.string().nullable().optional(),
  resumeUrl: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  skills: z.array(z.string()).nullable().optional(),
  userId: z.number(),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const CompanySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable().optional(),
  website: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  logoUrl: z.string().nullable().optional(),
  ownerId: z.number(),
});
export type Company = z.infer<typeof CompanySchema>;

export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  role: Roles,
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  company: CompanySchema.optional().nullable(),
  profile: ProfileSchema.optional().nullable(),
});
export type User = z.infer<typeof UserSchema>;

export const JobSchema = z.object({
  closed: z.boolean(),
  company: CompanySchema.optional(),
  id: z.number(),
  title: z.string(),
  description: z.string(),
  location: z.string().nullable().optional(),
  type: z.string(),
  salary: z.number().nullable().optional(),
  tags: z.array(z.string()).nullable().optional(),
  completed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  user: UserSchema.pick({ id: true, name: true, email: true }).optional(),
});
export type Job = z.infer<typeof JobSchema>;

export const ApplicationSchema = z.object({
  id: z.number(),
  coverNote: z.string().nullable().optional(),
  status: z.string(),
  jobId: z.number(),
  userId: z.number(),
  createdAt: z.string(),
  user: UserSchema.pick({
    id: true,
    name: true,
    email: true,
    profile: true,
  }).optional(),
});
export type Application = z.infer<typeof ApplicationSchema>;

// Request DTO schemas
export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: Roles.optional(),
});
export type RegisterInput = z.infer<typeof RegisterSchema>;

export const ProfileUpdateSchema = z.object({
  bio: z.string().min(1).optional(),
  resumeUrl: z.string().url().optional(),
  location: z.string().optional(),
  skills: z.array(z.string()).optional(),
});
export type ProfileUpdateInput = z.infer<typeof ProfileUpdateSchema>;

export const JobFiltersSchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).optional(),
  type: z.string().optional(),
  tags: z.string().optional(),
  location: z.string().optional(),
  search: z.string().optional(),
});
export type JobFilters = z.infer<typeof JobFiltersSchema>;

export const ApplyJobSchema = z.object({
  coverNote: z.string().optional(),
});
export type ApplyJobInput = z.infer<typeof ApplyJobSchema>;
