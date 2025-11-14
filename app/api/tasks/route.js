import { NextResponse } from 'next/server';
import { getAllTasks, createTask } from '@/lib/storage';

export async function GET() {
  return NextResponse.json(getAllTasks());
}

export async function POST(req) {
  const data = await req.json();
  const task = createTask(data);
  return NextResponse.json(task, { status: 201 });
}