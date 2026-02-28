import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Application } from '@/models/index';
import { ok, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';

export const GET = withAuth(async (req: NextRequest) => {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page   = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit  = Math.min(50, parseInt(searchParams.get('limit') || '15'));
    const status = searchParams.get('status') || '';
    const skip   = (page - 1) * limit;

    const query: Record<string, unknown> = {};
    if (status) query.status = status;

    const [applications, total] = await Promise.all([
      Application.find(query)
        .populate('jobId', 'title companyName city')
        .populate('userId', 'profilePhoto')
        .populate('resumeId', 'fileName filePath')
        .sort({ appliedAt: -1 })
        .skip(skip).limit(limit).lean(),
      Application.countDocuments(query),
    ]);

    return ok({ applications, total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');
