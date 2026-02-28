import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

export interface JWTPayload {
  userId: string;
  email: string;
  userType: 'user' | 'admin';
  roleId?: string;
  roleName?: string;
}

export function signAccessToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions);
}

export function signRefreshToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN } as jwt.SignOptions);
}

export function verifyAccessToken(token: string): JWTPayload {
  return jwt.verify(token, JWT_SECRET) as JWTPayload;
}

export function verifyRefreshToken(token: string): JWTPayload {
  return jwt.verify(token, JWT_REFRESH_SECRET) as JWTPayload;
}

export function getTokenFromRequest(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) return authHeader.slice(7);
  const cookie = req.cookies.get('access_token')?.value;
  return cookie || null;
}

// Middleware wrapper for protected API routes
export function withAuth(
  handler: (req: NextRequest, payload: JWTPayload, context?: any) => Promise<NextResponse>,
  requiredUserType?: 'user' | 'admin'
) {
  return async (req: NextRequest, context?: any): Promise<NextResponse> => {
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    try {
      const payload = verifyAccessToken(token);
      if (requiredUserType && payload.userType !== requiredUserType) {
        return NextResponse.json({ error: 'Access forbidden' }, { status: 403 });
      }
      return handler(req, payload, context);
    } catch {
      return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
    }
  };
}

// Permission check helper
export function checkPermission(
  handler: (req: NextRequest, payload: JWTPayload, context?: any) => Promise<NextResponse>,
  permission: string
) {
  return withAuth(async (req, payload, context) => {
    if (payload.userType !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }
    return handler(req, payload, context);
  }, 'admin');
}
