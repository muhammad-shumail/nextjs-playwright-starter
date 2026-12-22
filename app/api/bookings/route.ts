import { NextResponse } from 'next/server';
import { validateBooking } from '@/lib/validate';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ errors: { name: 'Invalid request' } }, { status: 400 });

  const errors = validateBooking(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  // Demo only: nothing is stored.
  return NextResponse.json({ ok: true, name: body.name.trim() }, { status: 201 });
}
