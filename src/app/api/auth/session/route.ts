import { NextResponse } from 'next/server';
import { adminAuth } from '@/modules/auth/admin';

const HOURS = Number(process.env.SESSION_MAX_AGE_HOURS ?? 8);
const EXPIRES_IN_MS = HOURS * 60 * 60 * 1000;

export async function POST(req: Request) {
  try {
    const { idToken } = await req.json();

    if (!idToken)
      return NextResponse.json({ error: 'Missing idToken' }, { status: 400 });

    // Create a Firebase session cookie
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: EXPIRES_IN_MS
    });

    const res = NextResponse.json({ ok: true });
    res.cookies.set('session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // secure only in prod to allow localhost dev
      sameSite: 'lax',
      maxAge: Math.floor(EXPIRES_IN_MS / 1000),
      path: '/'
    });
    return res;
  } catch (err: unknown) {
    console.log(err);
    return NextResponse.json(
      { error: 'Unable to create session' },
      { status: 401 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('session', '', { maxAge: 0, path: '/' });
  return res;
}
