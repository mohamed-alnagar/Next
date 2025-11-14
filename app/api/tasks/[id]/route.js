import { NextResponse } from 'next/server';
import { getTaskById, modifyTask, removeTask } from '@/lib/storage';

export async function GET(req, { params }) {
  const { id } = await params;
  const task = getTaskById(id);
  
  if (!task) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  
  return NextResponse.json(task);
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  const changes = await req.json();
  
  const updated = modifyTask(id, changes);
  
  if (!updated) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  
  return NextResponse.json(updated);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const removed = removeTask(id);
  
  if (!removed) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  
  return NextResponse.json({ success: true });
}