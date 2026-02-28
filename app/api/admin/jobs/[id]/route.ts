import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost } from '@/models/index';
import { ok, notFound, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';

export const PATCH = withAuth(async (req: NextRequest, _payload, { params }: any) => {
  try {
    await connectDB();
    const body = await req.json();
    const job  = await JobPost.findByIdAndUpdate(params.id, { ...body, lastEditedBy: _payload.userId }, { new: true });
    if (!job) return notFound('Job not found');
    return ok({ job });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');

export const DELETE = withAuth(async (_req: NextRequest, _payload, { params }: any) => {
  try {
    await connectDB();
    await JobPost.findByIdAndDelete(params.id);
    return ok({ message: 'Job deleted' });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');
