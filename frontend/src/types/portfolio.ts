export type SkillWorld = 'FULL_STACK' | 'DATA_ANALYTICS';
export type ProjectWorld = 'FULL_STACK' | 'DATA_ANALYTICS' | 'HYBRID';
export type ExperienceType = 'WORK_EXPERIENCE' | 'INTERNSHIP' | 'VIRTUAL_SIMULATION' | 'ACHIEVEMENT';
export type DocumentType = 'CERTIFICATE' | 'MARKSHEET' | 'OTHER';
export type CertificationCategory =
  | 'Data Analytics'
  | 'Software Engineering'
  | 'Cybersecurity'
  | 'Other';

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  'Data Analytics',
  'Software Engineering',
  'Cybersecurity',
  'Other',
];

export interface Profile {
  id: string;
  fullName: string;
  title: string;
  tagline: string;
  aboutText: string;
  aboutSecondary: string | null;
  technicalInterests: string[];
  professionalGoals: string | null;
  availabilityStatus: string;
  isAvailable: boolean;
  email: string | null;
  phone: string | null;
  location: string | null;
  college: string;
  degree: string;
  sgpa: string | null;
  cgpa: string | null;
  graduationInfo: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  githubUsername: string | null;
  avatarUrl: string | null;
  resumeUrl: string | null;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  world: SkillWorld;
  category: string;
  description: string | null;
  sortOrder: number;
}

export interface ProjectSkillRef {
  id: string;
  name: string;
  world: SkillWorld;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  longDescription: string | null;
  world: ProjectWorld;
  featured: boolean;
  status: string;
  imageUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  technologies: string[];
  features: string[];
  sortOrder: number;
  skills: ProjectSkillRef[];
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  type: ExperienceType;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  credentialUrl: string | null;
  sortOrder: number;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  fieldOfStudy: string | null;
  score: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
  highlights: string[];
  sortOrder: number;
}

export interface DocumentPreviewRef {
  id: string;
  title: string;
  mimeType: string;
  originalName: string;
  isApproved?: boolean;
  previewUrl: string;
}

export interface ManagedDocument {
  id: string;
  title: string;
  description: string | null;
  docType: DocumentType;
  category: string | null;
  originalName: string;
  storageProvider: string;
  externalUrl: string | null;
  mimeType: string;
  sizeBytes: number;
  isApproved: boolean;
  sortOrder: number;
  previewUrl: string;
  publicPreviewUrl: string | null;
  linkedCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface SubjectMark {
  id?: string;
  subjectName: string;
  subjectCode: string | null;
  marksObtained: string | null;
  maxMarks: string | null;
  grade: string | null;
  credits: string | null;
  sortOrder: number;
}

export interface AcademicRecord {
  id: string;
  semesterLabel: string;
  semesterNumber: number;
  academicYear: string | null;
  sgpa: string | null;
  totalMarks: string | null;
  resultStatus: string | null;
  showMarksPublic: boolean;
  sortOrder: number;
  subjects: SubjectMark[];
  marksheet: DocumentPreviewRef | null;
}

export interface AdminAcademicRecord {
  id: string;
  semesterLabel: string;
  semesterNumber: number;
  academicYear: string | null;
  sgpa: string | null;
  totalMarks: string | null;
  resultStatus: string | null;
  rollNumber: string | null;
  registrationNo: string | null;
  dateOfBirth: string | null;
  privateNotes: string | null;
  isApproved: boolean;
  showMarksPublic: boolean;
  marksheetDocId: string | null;
  marksheetDoc: DocumentPreviewRef | null;
  subjects: SubjectMark[];
  sortOrder: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string | null;
  credentialId: string | null;
  credentialUrl: string | null;
  category: string | null;
  description: string | null;
  documentId?: string | null;
  document?: DocumentPreviewRef | null;
  isApproved?: boolean;
  sortOrder: number;
}

export interface PortfolioAnalytics {
  counts: {
    fullStackSkills: number;
    dataAnalyticsSkills: number;
    projects: number;
    certifications: number;
    academicRecords: number;
    simulations: number;
    workExperiences: number;
  };
  dataAnalyticsByCategory: Array<{ category: string; count: number }>;
  fullStackByCategory: Array<{ category: string; count: number }>;
  projectsByWorld: Array<{ world: string; count: number }>;
}

export interface PortfolioPayload {
  profile: Profile | null;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  academicRecords: AcademicRecord[];
  analytics: PortfolioAnalytics;
}

export interface GitHubSummary {
  configured: boolean;
  username: string | null;
  profile: {
    login: string;
    name: string | null;
    avatarUrl: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    bio: string | null;
  } | null;
  repositories: Array<{
    name: string;
    description: string | null;
    htmlUrl: string;
    language: string | null;
    stargazersCount: number;
    forksCount: number;
    updatedAt: string;
  }>;
  languages: Array<{ name: string; count: number }>;
  fetchedAt: string | null;
  error?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface AdminOverview {
  projects: number;
  skills: number;
  experiences: number;
  education: number;
  certifications: number;
  documents: number;
  academicRecords: number;
  totalMessages: number;
  unreadMessages: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}
