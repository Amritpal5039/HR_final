import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import AdminUser from '@/models/AdminUser';
import { loginSchema } from '@/lib/validations';
import { signAccessToken, signRefreshToken } from '@/lib/auth';
import { badRequest, unauthorized, serverError } from '@/lib/api';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { userType = 'user' } = body;

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest('Invalid credentials format', parsed.error.flatten().fieldErrors);
    }
    const { email, password } = parsed.data;

    if (userType === 'admin') {
      // Admin login
      const admin = await AdminUser.findOne({ email: email.toLowerCase(), accountStatus: 'active' }).select('+passwordHash');
      if (!admin) return unauthorized('Invalid email or password');
      const valid = await bcrypt.compare(password, admin.passwordHash);
      if (!valid) return unauthorized('Invalid email or password');

      await AdminUser.findByIdAndUpdate(admin._id, { lastLoginAt: new Date() });

      const payload = {
        userId: admin._id.toString(),
        email: admin.email,
        userType: 'admin' as const,
        roleId: admin.roleId.toString(),
        roleName: admin.roleName,
      };
      const accessToken  = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      const res = NextResponse.json({ success: true, data: {
        accessToken, user: {
          _id: admin._id, email: admin.email,
          firstName: admin.firstName, lastName: admin.lastName,
          profilePhoto: admin.profilePhoto, roleName: admin.roleName,
          canPostJobs: admin.canPostJobs, canViewApplicants: admin.canViewApplicants,
          canManageUsers: admin.canManageUsers,
        },
      }});
      res.cookies.set('access_token',  accessToken,  { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 15 * 60 });
      res.cookies.set('refresh_token', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * 24 * 60 * 60, path: '/api/auth/refresh' });
      return res;
    }

    // User login
    const user = await User.findOne({ email: email.toLowerCase(), accountStatus: 'active' }).select('+passwordHash');
    if (!user) return unauthorized('Invalid email or password');
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return unauthorized('Invalid email or password');

    await User.findByIdAndUpdate(user._id, { lastLoginAt: new Date() });

    const payload = { userId: user._id.toString(), email: user.email, userType: 'user' as const };
    const accessToken  = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    const res = NextResponse.json({ success: true, data: {
      accessToken, user: {
        _id: user._id, email: user.email,
        firstName: user.firstName, lastName: user.lastName,
        profilePhoto: user.profilePhoto, emailVerified: user.emailVerified,
        isProfileComplete: user.isProfileComplete, city: user.city,
      },
    }});
    res.cookies.set('access_token',  accessToken,  { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 15 * 60 });
    res.cookies.set('refresh_token', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * 24 * 60 * 60, path: '/api/auth/refresh' });
    return res;

  } catch (err) {
    console.error('Login error:', err);
    return serverError();
  }
}
