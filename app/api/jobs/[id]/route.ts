import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost } from '@/models/index';
import { ok, notFound, serverError } from '@/lib/api';
import mongoose from 'mongoose';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const { id } = params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { $or: [{ _id: id }, { slug: id }] } : { slug: id };
    const job = await JobPost.findOne({ ...query, status: 'active' }).lean();
    if (!job) return notFound('Job not found');
    return ok(job);
  } catch (err) { console.error(err); return serverError(); }
}
