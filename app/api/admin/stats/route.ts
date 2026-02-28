import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost, Application } from '@/models/index';
import User from '@/models/User';
import { ContactEnquiry } from '@/models/extras';
import { ok, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';

export const GET = withAuth(async (_req: NextRequest, payload) => {
  try {
    if (payload.userType !== 'admin') return ok({});
    await connectDB();

    const [
      totalUsers, totalJobs, activeJobs, totalApplications,
      pendingApplications, newEnquiries,
      recentApplications, recentJobs,
    ] = await Promise.all([
      User.countDocuments({ accountStatus: 'active' }),
      JobPost.countDocuments(),
      JobPost.countDocuments({ status: 'active' }),
      Application.countDocuments(),
      Application.countDocuments({ status: 'pending' }),
      ContactEnquiry.countDocuments({ status: 'new' }),
      Application.find().sort({ appliedAt: -1 }).limit(5)
        .populate('jobId', 'title companyName')
        .lean(),
      JobPost.find({ status: 'active' }).sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    return ok({
      stats: { totalUsers, totalJobs, activeJobs, totalApplications, pendingApplications, newEnquiries },
      recentApplications,
      recentJobs,
    });
  } catch (err) {
    console.error(err);
    return serverError();
  }
}, 'admin');
