import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Application } from '@/models/index';
import User from '@/models/User';
import { ok, notFound, serverError, badRequest } from '@/lib/api';
import { withAuth } from '@/lib/auth';
import { sendApplicationStatusEmail } from '@/lib/mailer';

export const PATCH = withAuth(async (req: NextRequest, payload, { params }: any) => {
  try {
    await connectDB();
    const { status, note } = await req.json();
    const validStatuses = ['reviewing','shortlisted','interview_scheduled','offered','hired','rejected','withdrawn'];
    if (!validStatuses.includes(status)) return badRequest('Invalid status');

    const app = await Application.findById(params.id).populate('jobId', 'title companyName');
    if (!app) return notFound('Application not found');

    app.status = status;
    app.statusHistory.push({ status, changedBy: payload.userId as any, note, timestamp: new Date() });
    app.updatedAt = new Date();
    await app.save();

    // Notify applicant
    const user = await User.findById(app.userId);
    if (user) {
      const job = app.jobId as any;
      sendApplicationStatusEmail(user.email, user.firstName, job?.title || 'the position', status, job?.companyName || 'the company', note).catch(console.error);
    }

    return ok({ application: app, message: 'Status updated successfully' });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');
