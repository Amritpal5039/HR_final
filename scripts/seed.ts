/// <reference types="node" />
/// <reference types="dotenv" />

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

// when running under ts-node/esm __dirname isn't defined by default, so derive
// the project root from process.cwd() which is where the package.json lives.
// this also avoids TS errors about "Cannot find name '__dirname'".

const envPath = path.join(process.cwd(), '.env');
dotenv.config({ path: envPath });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/placement_hub';

// Inline simple schemas for seeding (avoids module resolution issues)
async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('✅ Connected to MongoDB');

  // mongoose.connection.db is only defined after a successful connect;
  // assert non‑null so TypeScript stops complaining about possible undefined.
  const db = mongoose.connection.db!;

  // Clear existing
  await db.dropDatabase();
  console.log('🗑️  Database cleared');

  // ── Roles ──
  const roles = await db.collection('roles').insertMany([
    {
      name: 'superadmin', description: 'Full access to everything', isSystem: true,
      permissions: {
        dashboard: true,
        jobPosts: { view: true, create: true, edit: true, delete: true },
        applicants: { view: true, viewResumes: true, updateStatus: true, addNotes: true, export: true },
        users: { view: true, create: true, edit: true, delete: true },
        companies: { view: true, create: true, edit: true },
        reports: true, settings: true, auditLogs: true,
      },
      createdAt: new Date(), updatedAt: new Date(),
    },
    {
      name: 'hr_manager', description: 'HR Manager with job and applicant access', isSystem: true,
      permissions: {
        dashboard: true,
        jobPosts: { view: true, create: true, edit: true, delete: false },
        applicants: { view: true, viewResumes: true, updateStatus: true, addNotes: true, export: true },
        users: { view: true, create: false, edit: false, delete: false },
        companies: { view: true, create: false, edit: false },
        reports: true, settings: false, auditLogs: false,
      },
      createdAt: new Date(), updatedAt: new Date(),
    },
    {
      name: 'recruiter', description: 'Can post jobs and manage applicants', isSystem: false,
      permissions: {
        dashboard: true,
        jobPosts: { view: true, create: true, edit: true, delete: false },
        applicants: { view: true, viewResumes: true, updateStatus: true, addNotes: true, export: false },
        users: { view: false, create: false, edit: false, delete: false },
        companies: { view: true, create: false, edit: false },
        reports: false, settings: false, auditLogs: false,
      },
      createdAt: new Date(), updatedAt: new Date(),
    },
    {
      name: 'viewer', description: 'View-only access', isSystem: false,
      permissions: {
        dashboard: true,
        jobPosts: { view: true, create: false, edit: false, delete: false },
        applicants: { view: true, viewResumes: false, updateStatus: false, addNotes: false, export: false },
        users: { view: true, create: false, edit: false, delete: false },
        companies: { view: true, create: false, edit: false },
        reports: true, settings: false, auditLogs: false,
      },
      createdAt: new Date(), updatedAt: new Date(),
    },
  ]);
  console.log('✅ Roles seeded');

  const superadminRoleId = roles.insertedIds[0]!; // should always exist

  // ── Superadmin ──
  const adminPass = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 12);
  await db.collection('adminusers').insertOne({
    email: (process.env.ADMIN_EMAIL || 'admin@theplacementhub.pk').toLowerCase(),
    passwordHash: adminPass,
    firstName: process.env.ADMIN_FIRST_NAME || 'Super',
    lastName: process.env.ADMIN_LAST_NAME || 'Admin',
    roleId: superadminRoleId,
    roleName: 'superadmin',
    canPostJobs: true, canViewApplicants: true, canManageUsers: true,
    canEditSettings: true, canExportData: true,
    accountStatus: 'active',
    createdAt: new Date(), updatedAt: new Date(),
  });
  console.log(`✅ Admin created: ${process.env.ADMIN_EMAIL || 'admin@theplacementhub.pk'}`);

  // ── Company ──
  const company = await db.collection('companies').insertOne({
    name: 'Systems Limited', slug: 'systems-limited',
    industry: 'Technology/IT', city: 'Lahore', website: 'https://www.systemsltd.com',
    description: 'Leading IT company in Pakistan', isVerified: true,
    size: '500+', createdAt: new Date(), updatedAt: new Date(),
  });

  // ── Sample Jobs ──
  const adminId = new mongoose.Types.ObjectId();
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  await db.collection('jobposts').insertMany([
    {
      title: 'Senior Frontend Developer', slug: 'senior-frontend-developer',
      companyId: company.insertedId, companyName: 'Systems Limited',
      description: 'We are looking for an experienced Frontend Developer to build scalable web applications using React and Next.js. You will work with a talented team to deliver high-quality enterprise software solutions.',
      responsibilities: ['Build scalable React/Next.js applications', 'Code review and mentoring', 'Performance optimization'],
      requirements: ['4+ years React experience', 'TypeScript proficiency', 'Strong CSS skills'],
      jobType: 'full_time', workMode: 'hybrid', industry: 'Technology/IT',
      role: 'Software Engineer', city: 'Lahore',
      salaryMin: 180000, salaryMax: 250000, salaryVisible: true, currency: 'PKR',
      experienceMin: 4, educationLevel: 'bachelors',
      skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'CSS'],
      gender: 'any', status: 'active', isFeatured: true, isUrgent: true,
      totalApplicants: 0, postedBy: adminId, expiresAt: expires,
      createdAt: now, updatedAt: now,
    },
    {
      title: 'Financial Analyst', slug: 'financial-analyst',
      companyId: company.insertedId, companyName: 'Habib Bank Limited',
      description: 'Analyze financial data, prepare management reports, and support strategic decision-making for the treasury division. You will work closely with senior leadership to provide data-driven insights.',
      responsibilities: ['Financial reporting and analysis', 'Budget planning', 'Risk assessment'],
      requirements: ['3+ years finance experience', 'ACCA/CPA preferred', 'Excel advanced skills'],
      jobType: 'full_time', workMode: 'onsite', industry: 'Banking/Finance',
      role: 'Financial Analyst', city: 'Karachi',
      salaryMin: 120000, salaryMax: 160000, salaryVisible: true, currency: 'PKR',
      experienceMin: 3, educationLevel: 'masters',
      skills: ['Financial Modeling', 'Excel', 'SAP', 'SQL'],
      gender: 'any', status: 'active', isFeatured: false, isUrgent: false,
      totalApplicants: 0, postedBy: adminId, expiresAt: expires,
      createdAt: now, updatedAt: now,
    },
    {
      title: 'HR Manager', slug: 'hr-manager',
      companyId: company.insertedId, companyName: 'Shifa International Hospital',
      description: 'Lead recruitment, employee relations, and policy development for a healthcare team of 500+ staff. Drive organizational culture and ensure compliance with labor laws.',
      responsibilities: ['End-to-end recruitment', 'Policy development', 'Employee engagement'],
      requirements: ['5+ years HR experience', 'Knowledge of Pakistan labor laws', 'CHRP certification preferred'],
      jobType: 'full_time', workMode: 'onsite', industry: 'Healthcare',
      role: 'HR Manager', city: 'Islamabad',
      salaryMin: 100000, salaryMax: 140000, salaryVisible: true, currency: 'PKR',
      experienceMin: 5, educationLevel: 'masters',
      skills: ['Recruitment', 'HRIS', 'Labor Law', 'Policy Writing'],
      gender: 'any', status: 'active', isFeatured: false, isUrgent: false,
      totalApplicants: 0, postedBy: adminId, expiresAt: expires,
      createdAt: now, updatedAt: now,
    },
  ]);
  console.log('✅ Sample jobs seeded');

  // ── Reviews ──
  await db.collection('reviews').insertMany([
    { name: 'Ali Hassan', jobTitle: 'Frontend Developer', company: 'Systems Limited', rating: 5, reviewText: 'Found my dream job in 3 weeks. The team was incredibly helpful!', isApproved: true, isFeatured: true, createdAt: now },
    { name: 'Dr. Sara Malik', jobTitle: 'Medical Officer', company: 'Shifa Hospital', rating: 5, reviewText: 'Professional and efficient. Had 3 interview offers within days.', isApproved: true, isFeatured: true, createdAt: now },
    { name: 'Usman Tariq', jobTitle: 'Finance Manager', company: 'MCB Bank', rating: 5, reviewText: 'The interview coaching was a game-changer. Highly recommended!', isApproved: true, isFeatured: false, createdAt: now },
  ]);
  console.log('✅ Reviews seeded');

  console.log('\n🎉 Seed completed successfully!\n');
  console.log('Admin Login Credentials:');
  console.log(`Email:    ${process.env.ADMIN_EMAIL || 'admin@theplacementhub.pk'}`);
  console.log(`Password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
  console.log('\nAdmin Portal: http://localhost:3000/auth/login (select Admin tab)\n');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
