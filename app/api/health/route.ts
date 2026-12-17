import { NextResponse } from 'next/server';
import source from '../../../service-usage.json';

export function GET() {
  return NextResponse.json({ status: 'ok', records: source.length });
}
