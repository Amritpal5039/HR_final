import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { ok, notFound, serverError } from '@/lib/api';
import { withAuth } from '@/lib/auth';
import { updateProfileSchema } from '@/lib/validations';

export const GET = withAuth(async (_req, payload) => {
  await connectDB();
  const user = await User.findById(payload.userId);
  if (!user) return notFound('User not found');
  return ok(user);
});

export const PUT = withAuth(async (req: NextRequest, payload) => {
  await connectDB();
  const body = await req.json();
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) return ok({ error: 'Validation failed' });
  const user = await User.findByIdAndUpdate(payload.userId, { ...parsed.data, updatedAt: new Date() }, { new: true });
  if (!user) return notFound();
  const stored = { _id: user._id, email: user.email, firstName: user.firstName, lastName: user.lastName, profilePhoto: user.profilePhoto };
  return ok({ user: stored, message: 'Profile updated' });
});
