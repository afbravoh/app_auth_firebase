import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
  const url = new URL(req.url);

  if (url.pathname === '/') {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  const isProtected = url.pathname.startsWith('/protected');
  if (!isProtected) return NextResponse.next();

  const cookie = req.cookies.get('session')?.value;
  if (!cookie) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = { matcher: ['/', '/protected/:path*'] };
