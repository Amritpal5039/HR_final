import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost } from '@/models/index';
import { jobPostSchema } from '@/lib/validations';
import { ok, created, badRequest, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';
import { slugify } from '@/lib/api';

// GET /api/jobs - list active jobs
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page  = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(20, parseInt(searchParams.get('limit') || '12'));
    const skip  = (page - 1) * limit;

    const query = { status: 'active', expiresAt: { $gt: new Date() } };
    const [jobs, total] = await Promise.all([
      JobPost.find(query).sort({ isFeatured: -1, isUrgent: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      JobPost.countDocuments(query),
    ]);

    return ok({ jobs, total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

// POST /api/jobs - create a job (admin only)
export const POST = withAuth(async (req, payload) => {
  try {
    if (payload.userType !== 'admin') return badRequest('Admin access required');
    await connectDB();
    const body = await req.json();
    const parsed = jobPostSchema.safeParse(body);
    if (!parsed.success) return badRequest('Validation failed', parsed.error.flatten().fieldErrors);

    const data = parsed.data;
    const baseSlug = slugify(data.title);
    let slug = baseSlug;
    let counter = 1;
    while (await JobPost.findOne({ slug })) { slug = `${baseSlug}-${counter++}`; }

    const job = await JobPost.create({
      ...data, slug,
      status:   'active',
      postedBy: payload.userId,
      expiresAt: data.expiresAt ? new Date(data.expiresAt) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    return created(job);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}, 'admin');
