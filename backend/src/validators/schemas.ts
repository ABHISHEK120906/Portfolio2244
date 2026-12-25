import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .transform((v) => (v === '' ? null : v))
  .nullable()
  .optional()
  .refine(
    (v) => {
      if (!v) return true;
      if (v.startsWith('/')) return true;
      try {
        const parsed = new URL(v);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Must be a valid http(s) URL or relative path.' }
  );

const optionalString = z
  .string()
  .trim()
  .transform((v) => (v === '' ? null : v))
  .nullable()
  .optional();

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required.'),
  password: z.string().min(1, 'Password is required.'),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(160),
  tagline: z.string().trim().min(2).max(240),
  aboutText: z.string().trim().min(10).max(2000),
  aboutSecondary: optionalString,
  technicalInterests: z.array(z.string().trim().min(1).max(100)).default([]),
  professionalGoals: optionalString,
  availabilityStatus: z.string().trim().min(1).max(120),
  isAvailable: z.boolean(),
  email: z
    .string()
    .trim()
    .transform((v) => (v === '' ? null : v))
    .nullable()
    .optional()
    .refine((v) => !v || z.string().email().safeParse(v).success, {
      message: 'Must be a valid email address.',
    }),
  phone: optionalString,
  location: optionalString,
  college: z.string().trim().min(2).max(200),
  degree: z.string().trim().min(2).max(200),
  sgpa: optionalString,
  cgpa: optionalString,
  graduationInfo: optionalString,
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  githubUsername: optionalString,
  avatarUrl: optionalUrl,
  resumeUrl: optionalUrl,
});

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(80),
  world: z.enum(['FULL_STACK', 'DATA_ANALYTICS']),
  category: z.string().trim().min(1).max(80),
  description: optionalString,
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(2).max(140),
  subtitle: optionalString,
  description: z.string().trim().min(5).max(1000),
  longDescription: optionalString,
  world: z.enum(['FULL_STACK', 'DATA_ANALYTICS', 'HYBRID']),
  featured: z.boolean().default(false),
  status: z.string().trim().min(1).max(60).default('Completed'),
  imageUrl: optionalUrl,
  githubUrl: optionalUrl,
  liveUrl: optionalUrl,
  technologies: z.array(z.string().trim().min(1).max(60)).default([]),
  features: z.array(z.string().trim().min(1).max(240)).default([]),
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
  skillIds: z.array(z.string().trim().min(1)).optional(),
});

export const experienceSchema = z.object({
  title: z.string().trim().min(2).max(160),
  organization: z.string().trim().min(2).max(160),
  type: z.enum(['WORK_EXPERIENCE', 'INTERNSHIP', 'VIRTUAL_SIMULATION', 'ACHIEVEMENT']),
  location: optionalString,
  startDate: optionalString,
  endDate: optionalString,
  isCurrent: z.boolean().default(false),
  description: z.string().trim().min(5).max(2000),
  highlights: z.array(z.string().trim().min(1).max(240)).default([]),
  credentialUrl: optionalUrl,
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const educationSchema = z.object({
  degree: z.string().trim().min(2).max(180),
  institution: z.string().trim().min(2).max(200),
  fieldOfStudy: optionalString,
  score: optionalString,
  startDate: optionalString,
  endDate: optionalString,
  description: optionalString,
  highlights: z.array(z.string().trim().min(1).max(240)).default([]),
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const CERTIFICATION_CATEGORIES = [
  'Data Analytics',
  'Software Engineering',
  'Cybersecurity',
  'Other',
] as const;

export const certificationSchema = z.object({
  title: z.string().trim().min(2).max(180),
  issuer: z.string().trim().min(2).max(160),
  issueDate: optionalString,
  credentialId: optionalString,
  credentialUrl: optionalUrl,
  category: z.enum(CERTIFICATION_CATEGORIES).default('Other'),
  description: optionalString,
  documentId: optionalString,
  isApproved: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const documentMetadataSchema = z.object({
  title: z.string().trim().min(2).max(180),
  description: optionalString,
  docType: z.enum(['CERTIFICATE', 'MARKSHEET', 'OTHER']).default('CERTIFICATE'),
  category: z.enum(CERTIFICATION_CATEGORIES).default('Other'),
  externalUrl: optionalUrl,
  isApproved: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const subjectMarkSchema = z.object({
  id: z.string().trim().optional(),
  subjectName: z.string().trim().min(1).max(160),
  subjectCode: optionalString,
  marksObtained: optionalString,
  maxMarks: optionalString,
  grade: optionalString,
  credits: optionalString,
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});

export const academicRecordSchema = z.object({
  semesterLabel: z.string().trim().min(1).max(100),
  semesterNumber: z.coerce.number().int().min(1).max(20),
  academicYear: optionalString,
  sgpa: optionalString,
  totalMarks: optionalString,
  resultStatus: optionalString,
  // Sensitive fields — strictly admin-only
  rollNumber: optionalString,
  registrationNo: optionalString,
  dateOfBirth: optionalString,
  privateNotes: optionalString,
  isApproved: z.boolean().default(false),
  showMarksPublic: z.boolean().default(false),
  marksheetDocId: optionalString,
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
  subjects: z.array(subjectMarkSchema).optional(),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: optionalString,
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(3000),
});
