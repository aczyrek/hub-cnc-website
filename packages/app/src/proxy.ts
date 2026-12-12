import { DEFAULT_LOCALE, localizedPath } from '@hub-cnc/core';
import { type NextRequest, NextResponse } from 'next/server';
import { cookieName } from './domains/inquiry/csrf';

// Return a client error before dispatching a foreign POST to a Server Action.
export function proxy(request: NextRequest) {
  if (request.method === 'POST') {
    const origin = request.headers.get('origin');
    if (!origin || URL.parse(origin)?.host !== request.headers.get('host'))
      return new NextResponse(null, { status: 403 });
  }
  if (
    request.method === 'GET' &&
    request.nextUrl.pathname === localizedPath('inquiry', DEFAULT_LOCALE) &&
    !request.cookies.has(cookieName)
  ) {
    const token = crypto.randomUUID();
    request.cookies.set(cookieName, token);
    const response = NextResponse.next({ request: { headers: request.headers } });
    response.cookies.set(cookieName, token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/',
    });
    return response;
  }
  return NextResponse.next();
}
