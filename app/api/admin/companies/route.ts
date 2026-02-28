import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Company } from '@/models/index';
import { ok, created, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';
import { slugify } from '@/lib/api';

export const GET = withAuth(async () => {
  await connectDB();
  const companies = await Company.find().sort({ name: 1 }).lean();
  return ok({ companies, total: companies.length });
}, 'admin');

export const POST = withAuth(async (req: NextRequest, payload) => {
  await connectDB();
  const body = await req.json();
  const baseSlug = slugify(body.name); let slug = baseSlug; let i = 1;
  while (await Company.findOne({ slug })) { slug = `${baseSlug}-${i++}`; }
  const company = await Company.create({ ...body, slug, addedBy: payload.userId });
  return created({ company });
}, 'admin');
