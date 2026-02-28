import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Application, JobPost } from '@/models/index';
import { Resume } from '@/models/index';
import User from '@/models/User';
import { ok, created, badRequest, conflict, notFound, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';

// POST /api/applications - submit application
export const POST = withAuth(async (req, payload) => {
  try {
    await connectDB();
    const body = await req.json();
    const { jobId, coverLetter } = body;

    if (!jobId) return badRequest('Job ID is required');

    // Check already applied
    const exists = await Application.findOne({ jobId, userId: payload.userId });
    if (exists) return conflict('You have already applied for this job');

    // Verify job exists and is active
    const job = await JobPost.findOne({ _id: jobId, status: 'active' });
    if (!job) return notFound('Job not found or no longer active');

    // Get user for snapshot
    const user = await User.findById(payload.userId);
    if (!user) return badRequest('User not found');

    // Get active resume
    const resume = await Resume.findOne({ userId: payload.userId, isActive: true });

    const application = await Application.create({
      jobId, userId: payload.userId,
      resumeId: resume?._id,
      applicantSnapshot: {
        firstName: user.firstName, lastName: user.lastName,
        email: user.email, phone: user.phone, city: user.city,
        yearsExperience: user.yearsExperience, skills: user.skills,
        educationLevel: undefined, jobTitle: user.jobTitle,
      },
      coverLetter,
      status: 'pending',
      statusHistory: [{ status: 'pending', timestamp: new Date() }],
      appliedAt: new Date(),
    });

    // Increment applicant count
    await JobPost.findByIdAndUpdate(jobId, { $inc: { totalApplicants: 1 } });

    return created({ message: 'Application submitted successfully!', applicationId: application._id });
  } catch (err) {
    console.error(err);
    return serverError();
  }
});

// GET /api/applications/my - user's applications
export const GET = withAuth(async (req, payload) => {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page  = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = 10;
    const skip  = (page - 1) * limit;

    const [applications, total] = await Promise.all([
      Application.find({ userId: payload.userId })
        .populate('jobId', 'title companyName city jobType status')
        .sort({ appliedAt: -1 })
        .skip(skip).limit(limit).lean(),
      Application.countDocuments({ userId: payload.userId }),
    ]);

    return ok({ applications, total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    return serverError();
  }
});
