import { NextResponse } from 'next/server';
import source from '../../../service-usage.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  const rows = source.map((row) => ({ ...row, service: row.service.trim().toLowerCase() }));
  return NextResponse.json(rows, { headers: { 'Cache-Control': 'no-store' } });
}
