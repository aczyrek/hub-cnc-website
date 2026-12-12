import { type NextRequest, NextResponse } from 'next/server';

// Return a client error before dispatching a foreign POST to a Server Action.
export function proxy(request: NextRequest) {
  if (request.method === 'POST') {
    const origin = request.headers.get('origin');
    if (!origin || URL.parse(origin)?.host !== request.headers.get('host'))
      return new NextResponse(null, { status: 403 });
  }
  return NextResponse.next();
}
