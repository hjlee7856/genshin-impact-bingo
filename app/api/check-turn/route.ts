import { NextRequest, NextResponse } from 'next/server';

import { validateAndAutoAdvanceTurn } from '@/lib/game';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 10;

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const clientIP =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    'unknown';

  const now = Date.now();
  const key = clientIP;
  const record = rateLimitMap.get(key);

  if (record && now < record.resetTime) {
    if (record.count >= MAX_REQUESTS) {
      return new Response('Too many requests', { status: 429 });
    }
    record.count++;
  } else {
    rateLimitMap.set(key, { count: 1, resetTime: now + WINDOW_MS });
  }

  const result = await validateAndAutoAdvanceTurn();

  return NextResponse.json(result);
}
