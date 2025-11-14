'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Plus, Trash } from 'lucide-react';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('/api/tasks')
      .then(r => r.json())
      .then(setTasks);
  }, []);

  const handleDelete = async (taskId) => {
    if (!confirm('تأكيد الحذف؟')) return;
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleToggle = async (task) => {
    await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done }),
    });
    setTasks(tasks.map(t => t.id === task.id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">قائمة المهام</h1>
        <Link href="/tasks/create" className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
          <Plus size={20} />
          جديد
        </Link>
      </div>

      <div className="space-y-3">
        {tasks.map(task => (
          <div key={task.id} className="bg-white rounded-lg shadow p-5 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <input 
                type="checkbox" 
                checked={task.done}
                onChange={() => handleToggle(task)}
                className="w-5 h-5"
              />
              <Link href={`/tasks/${task.id}`} className="flex-1">
                <span className={task.done ? 'line-through text-gray-400' : 'text-gray-800'}>
                  {task.content}
                </span>
              </Link>
            </div>
            <button onClick={() => handleDelete(task.id)} className="text-red-500 hover:text-red-700">
              <Trash size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}