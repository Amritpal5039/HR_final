import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { JobPost } from '@/models/index';
import { ok, serverError, paginate } from '@/lib/api';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);

    const keyword     = searchParams.get('keyword') || '';
    const city        = searchParams.get('city') || '';
    const industry    = searchParams.get('industry') || '';
    const jobType     = searchParams.get('jobType') || '';
    const workMode    = searchParams.get('workMode') || '';
    const experienceMin = searchParams.get('experienceMin');
    const educationLevel = searchParams.get('educationLevel') || '';
    const salaryMin   = searchParams.get('salaryMin');
    const salaryMax   = searchParams.get('salaryMax');
    const isFeatured  = searchParams.get('isFeatured');
    const page        = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit       = Math.min(50, parseInt(searchParams.get('limit') || '12'));
    const sortBy      = searchParams.get('sortBy') || 'createdAt';
    const sortOrder   = searchParams.get('sortOrder') === 'asc' ? 1 : -1;

    const query: Record<string, unknown> = {
      status:    'active',
      expiresAt: { $gt: new Date() },
    };

    if (keyword) {
      query.$text = { $search: keyword };
    }
    if (city)         query.city     = { $regex: city, $options: 'i' };
    if (industry)     query.industry = industry;
    if (jobType)      query.jobType  = jobType;
    if (workMode)     query.workMode = workMode;
    if (educationLevel) query.educationLevel = educationLevel;
    if (isFeatured === 'true') query.isFeatured = true;
    if (experienceMin) query.experienceMin = { $lte: parseInt(experienceMin) };
    if (salaryMin) query.salaryMax = { $gte: parseInt(salaryMin) };
    if (salaryMax) query.salaryMin = { ...(query.salaryMin as object || {}), $lte: parseInt(salaryMax) };

    const sortField: Record<string, 1 | -1> = keyword
      ? { score: { $meta: 'textScore' } as unknown as 1 }
      : { [sortBy]: sortOrder };

    const skip = (page - 1) * limit;
    const [jobs, total] = await Promise.all([
      JobPost.find(query).sort(sortField).skip(skip).limit(limit).lean(),
      JobPost.countDocuments(query),
    ]);

    return ok(paginate(jobs, total, page, limit));
  } catch (err) {
    console.error('Jobs search error:', err);
    return serverError();
  }
}
