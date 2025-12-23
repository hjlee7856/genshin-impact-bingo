import { NextResponse } from 'next/server';

import { validateAndAutoAdvanceTurn } from '@/lib/game';

export const dynamic = 'force-dynamic';

export async function POST() {
  const result = await validateAndAutoAdvanceTurn();

  return NextResponse.json(result);
}
