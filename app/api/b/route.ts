import { after } from 'next/server';
import { NextResponse } from 'next/server';
import { doHeavyLogic } from '../../../lib/heavy';

export const runtime = 'nodejs';
export const maxDuration = 600;

interface RequestData {
  id: number;
  message: string;
}

function getBaseUrl() {
  if (process.env.BASE_URL) return process.env.BASE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000'; // fallback for local development
}

export async function POST(request: Request) {
  const data: RequestData = await request.json();
  const res = NextResponse.json({ status: 'processing B' }, { status: 202 });

  after(async () => {
    try {
      await doHeavyLogic(data);
      const baseUrl = getBaseUrl();
      await fetch(`${baseUrl}/api/c`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fromB: data }),
      });
    } catch (err) {
      console.error('B background work failed', err);
    }
  });

  return res;
}
