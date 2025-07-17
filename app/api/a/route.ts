import { after } from 'next/server';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 300;

interface RequestPayload {
  id: number;
  message: string;
}

function getBaseUrl() {
  if (process.env.BASE_URL) return process.env.BASE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000'; // fallback for local development
}

export async function POST(request: Request) {
  const payload: RequestPayload = await request.json();
  const res = NextResponse.json({ status: 'queued A→B' }, { status: 202 });

  after(async () => {
    try {
      const baseUrl = getBaseUrl();
      await fetch(`${baseUrl}/api/b`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error('A→B dispatch failed', err);
    }
  });

  return res;
}
