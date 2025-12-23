import { NextResponse } from 'next/server';

import { validateAndAutoAdvanceTurn } from '@/lib/game';

export async function POST() {
  const result = await validateAndAutoAdvanceTurn();

  return NextResponse.json(result);
}
