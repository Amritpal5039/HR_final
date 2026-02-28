import mongoose, { Schema, Document, Model } from 'mongoose';

// ─── COMPANY ───
export interface ICompany extends Document {
  name: string; slug: string; logo?: string; website?: string;
  industry?: string; size?: string; city?: string; address?: string;
  description?: string; isVerified: boolean;
  contactPerson?: { name?: string; email?: string; phone?: string };
  addedBy?: mongoose.Types.ObjectId;
  createdAt: Date; updatedAt: Date;
}
const CompanySchema = new Schema<ICompany>({
  name:        { type: String, required: true },
  slug:        { type: String, unique: true },
  logo:        String, website: String,
  industry:    String,
  size:        { type: String, enum: ['1-10','11-50','51-200','201-500','500+'] },
  city:        String, address: String, description: String,
  isVerified:  { type: Boolean, default: false },
  contactPerson: { name: String, email: String, phone: String },
  addedBy:     { type: Schema.Types.ObjectId, ref: 'AdminUser' },
}, { timestamps: true });
CompanySchema.index({ slug: 1 }); CompanySchema.index({ industry: 1 });
export const Company: Model<ICompany> = mongoose.models.Company || mongoose.model<ICompany>('Company', CompanySchema);

// ─── JOB POST ───
export interface IJobPost extends Document {
  title: string; slug: string;
  companyId: mongoose.Types.ObjectId; companyName: string;
  description: string; responsibilities: string[]; requirements: string[]; niceToHave: string[];
  jobType: string; workMode: string; industry: string; role: string; department?: string;
  city: string; province?: string; country: string;
  salaryMin?: number; salaryMax?: number; salaryVisible: boolean; currency: string;
  experienceMin?: number; experienceMax?: number;
  educationLevel?: string; skills: string[]; gender: string;
  status: string; isFeatured: boolean; isUrgent: boolean;
  expiresAt?: Date; applicationDeadline?: Date; maxApplicants?: number; totalApplicants: number;
  postedBy: mongoose.Types.ObjectId; lastEditedBy?: mongoose.Types.ObjectId;
  createdAt: Date; updatedAt: Date;
}
const JobPostSchema = new Schema<IJobPost>({
  title:       { type: String, required: true },
  slug:        { type: String, unique: true },
  companyId:   { type: Schema.Types.ObjectId, ref: 'Company', required: true },
  companyName: { type: String, required: true },
  description: { type: String, required: true },
  responsibilities: [String], requirements: [String], niceToHave: [String],
  jobType:     { type: String, enum: ['full_time','part_time','contract','freelance','internship'], required: true },
  workMode:    { type: String, enum: ['onsite','remote','hybrid'], required: true },
  industry:    { type: String, required: true },
  role:        { type: String, required: true },
  department:  String,
  city:        { type: String, required: true },
  province:    String,
  country:     { type: String, default: 'Pakistan' },
  salaryMin:   Number, salaryMax: Number,
  salaryVisible: { type: Boolean, default: true },
  currency:    { type: String, default: 'PKR' },
  experienceMin: Number, experienceMax: Number,
  educationLevel: String,
  skills:      [String],
  gender:      { type: String, enum: ['any','male','female'], default: 'any' },
  status:      { type: String, enum: ['draft','active','paused','closed','expired'], default: 'draft' },
  isFeatured:  { type: Boolean, default: false },
  isUrgent:    { type: Boolean, default: false },
  expiresAt:   Date, applicationDeadline: Date, maxApplicants: Number,
  totalApplicants: { type: Number, default: 0 },
  postedBy:    { type: Schema.Types.ObjectId, ref: 'AdminUser', required: true },
  lastEditedBy:{ type: Schema.Types.ObjectId, ref: 'AdminUser' },
}, { timestamps: true });
JobPostSchema.index({ slug: 1 }); JobPostSchema.index({ status: 1, expiresAt: 1 });
JobPostSchema.index({ city: 1, jobType: 1 }); JobPostSchema.index({ industry: 1 });
JobPostSchema.index({ skills: 1 }); JobPostSchema.index({ createdAt: -1 });
JobPostSchema.index({ title: 'text', description: 'text', role: 'text', skills: 'text' });
export const JobPost: Model<IJobPost> = mongoose.models.JobPost || mongoose.model<IJobPost>('JobPost', JobPostSchema);

// ─── APPLICATION ───
export interface IApplication extends Document {
  jobId: mongoose.Types.ObjectId; userId: mongoose.Types.ObjectId; resumeId?: mongoose.Types.ObjectId;
  applicantSnapshot: {
    firstName: string; lastName: string; email: string; phone: string;
    city?: string; yearsExperience?: number; skills: string[];
    educationLevel?: string; jobTitle?: string;
  };
  coverLetter?: string;
  status: 'pending'|'reviewing'|'shortlisted'|'interview_scheduled'|'offered'|'hired'|'rejected'|'withdrawn';
  statusHistory: Array<{ status: string; changedBy?: mongoose.Types.ObjectId; note?: string; timestamp: Date }>;
  adminNotes?: string; rating?: number;
  interviewDate?: Date; interviewMode?: string;
  applicantNotified: boolean;
  appliedAt: Date; updatedAt: Date;
}
const ApplicationSchema = new Schema<IApplication>({
  jobId:    { type: Schema.Types.ObjectId, ref: 'JobPost', required: true },
  userId:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
  resumeId: { type: Schema.Types.ObjectId, ref: 'Resume' },
  applicantSnapshot: {
    firstName: String, lastName: String, email: String, phone: String,
    city: String, yearsExperience: Number, skills: [String], educationLevel: String, jobTitle: String,
  },
  coverLetter: String,
  status: {
    type: String,
    enum: ['pending','reviewing','shortlisted','interview_scheduled','offered','hired','rejected','withdrawn'],
    default: 'pending',
  },
  statusHistory: [{ status: String, changedBy: { type: Schema.Types.ObjectId, ref: 'AdminUser' }, note: String, timestamp: { type: Date, default: Date.now } }],
  adminNotes: String, rating: { type: Number, min: 1, max: 5 },
  interviewDate: Date, interviewMode: String,
  applicantNotified: { type: Boolean, default: false },
  appliedAt:  { type: Date, default: Date.now },
  updatedAt:  { type: Date, default: Date.now },
});
ApplicationSchema.index({ jobId: 1, userId: 1 }, { unique: true });
ApplicationSchema.index({ userId: 1, appliedAt: -1 });
ApplicationSchema.index({ jobId: 1, status: 1 });
export const Application: Model<IApplication> = mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);

// ─── RESUME ───
export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  fileName: string; filePath: string; fileSize: number; mimeType: string;
  version: number; isActive: boolean; uploadedAt: Date;
}
const ResumeSchema = new Schema<IResume>({
  userId:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  fileName:   { type: String, required: true },
  filePath:   { type: String, required: true },
  fileSize:   Number, mimeType: String,
  version:    { type: Number, default: 1 },
  isActive:   { type: Boolean, default: true },
  uploadedAt: { type: Date, default: Date.now },
});
ResumeSchema.index({ userId: 1, isActive: 1 });
export const Resume: Model<IResume> = mongoose.models.Resume || mongoose.model<IResume>('Resume', ResumeSchema);
