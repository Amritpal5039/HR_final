import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { registerSchema } from '@/lib/validations';
import { created, badRequest, conflict, serverError } from '@/lib/api';
import { sendVerificationEmail } from '@/lib/mailer';
import { generateToken } from '@/lib/api';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest('Validation failed', parsed.error.flatten().fieldErrors);
    }
    const data = parsed.data;

    // Check duplicate email
    const exists = await User.findOne({ email: data.email.toLowerCase() });
    if (exists) return conflict('An account with this email already exists');

    // Hash password (reduced rounds for better performance)
    const passwordHash = await bcrypt.hash(data.password, 10);
    const verificationToken = generateToken(48);

    const user = await User.create({
      email: data.email.toLowerCase(),
      passwordHash,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      gender: data.gender || undefined,
      cnic: data.cnic,
      city: data.city,
      jobTitle: data.currentJobTitle,
      yearsExperience: data.yearsExperience || 0,
      skills: data.skills || [],
      linkedinUrl: data.linkedinUrl,
      emailVerified: false,
      emailVerificationToken: verificationToken,
      emailVerificationExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // Send verification email (non-blocking)
    sendVerificationEmail(user.email, user.firstName, verificationToken).catch(console.error);

    return created({
      message: 'Account created! Please check your email to verify your account.',
      userId: user._id,
    });
  } catch (err) {
    console.error('Register error:', err);
    return serverError();
  }
}
