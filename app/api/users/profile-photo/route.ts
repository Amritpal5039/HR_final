import { NextRequest } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { withAuth } from '@/lib/auth';
import { badRequest, ok, serverError } from '@/lib/api';

export const POST = withAuth(async (req: NextRequest, payload) => {
  try {
    const formData = await req.formData();
    const file = formData.get('photo') as File | null;
    if (!file) return badRequest('No photo provided');
    if (!file.type.startsWith('image/')) return badRequest('File must be an image');
    if (file.size > 2 * 1024 * 1024) return badRequest('Image must be under 2MB');

    const ext = file.name.split('.').pop() || 'jpg';
    const fileName = `photo-${payload.userId}-${Date.now()}.${ext}`;
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'photos');
    await mkdir(uploadDir, { recursive: true });
    const bytes = await file.arrayBuffer();
    await writeFile(path.join(uploadDir, fileName), Buffer.from(bytes));
    const url = `/uploads/photos/${fileName}`;

    await connectDB();
    await User.findByIdAndUpdate(payload.userId, { profilePhoto: url });
    return ok({ url, message: 'Photo uploaded successfully' });
  } catch (err) { console.error(err); return serverError(); }
});
