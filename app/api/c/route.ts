import { NextResponse } from 'next/server';
import { store } from '../../../lib/store';

interface InfoPayload {
  fromB: {
    id: number;
    message: string;
  };
}

export async function POST(request: Request) {
  const info: InfoPayload = await request.json();
  store.push(info);
  return NextResponse.json({ status: 'done C' });
}
