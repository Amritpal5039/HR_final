import { NextRequest } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { connectDB } from '@/lib/mongodb';
import { Resume } from '@/models/index';
import { withAuth } from '@/lib/auth';
import { badRequest, ok, serverError } from '@/lib/api';

export const POST = withAuth(async (req: NextRequest, payload) => {
  try {
    const formData = await req.formData();
    const file = formData.get('resume') as File | null;

    if (!file) return badRequest('No resume file provided');

    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) return badRequest('File must be PDF or Word document (.pdf, .doc, .docx)');
    if (file.size > 5 * 1024 * 1024) return badRequest('File must be under 5MB');

    await connectDB();

    // Deactivate previous resumes
    await Resume.updateMany({ userId: payload.userId }, { isActive: false });

    // Get version number
    const count = await Resume.countDocuments({ userId: payload.userId });

    const ext = file.name.split('.').pop() || 'pdf';
    const fileName = `resume-${payload.userId}-v${count + 1}-${Date.now()}.${ext}`;
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'resumes');
    await mkdir(uploadDir, { recursive: true });

    const bytes = await file.arrayBuffer();
    await writeFile(path.join(uploadDir, fileName), Buffer.from(bytes));

    const resume = await Resume.create({
      userId:     payload.userId,
      fileName:   file.name,
      filePath:   `/uploads/resumes/${fileName}`,
      fileSize:   file.size,
      mimeType:   file.type,
      version:    count + 1,
      isActive:   true,
      uploadedAt: new Date(),
    });

    return ok({ resume, message: 'Resume uploaded successfully' });
  } catch (err) {
    console.error(err);
    return serverError();
  }
});
