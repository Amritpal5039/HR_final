import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost, Company } from '@/models/index';
import { ok, created, serverError, badRequest } from '@/lib/api';
import { withAuth } from '@/lib/auth';
import { jobPostSchema } from '@/lib/validations';
import { slugify } from '@/lib/api';

export const GET = withAuth(async (req: NextRequest) => {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page  = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(50, parseInt(searchParams.get('limit') || '20'));
    const skip  = (page - 1) * limit;
    const [jobs, total] = await Promise.all([
      JobPost.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      JobPost.countDocuments(),
    ]);
    return ok({ jobs, total, page, limit });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');

export const POST = withAuth(async (req: NextRequest, payload) => {
  try {
    await connectDB();
    const body   = await req.json();
    const parsed = jobPostSchema.safeParse(body);
    if (!parsed.success) return badRequest('Validation failed', parsed.error.flatten().fieldErrors);
    const data = parsed.data;
    const company = await Company.findById(data.companyId);
    if (!company) return badRequest('Company not found');
    const baseSlug = slugify(`${data.title}-${company.name}`);
    let slug = baseSlug; let i = 1;
    while (await JobPost.findOne({ slug })) { slug = `${baseSlug}-${i++}`; }
    const job = await JobPost.create({ ...data, slug, companyName: company.name, postedBy: payload.userId, status: body.status || 'draft', expiresAt: data.expiresAt ? new Date(data.expiresAt) : new Date(Date.now() + 60*24*60*60*1000) });
    return created({ job });
  } catch (err) { console.error(err); return serverError(); }
}, 'admin');
