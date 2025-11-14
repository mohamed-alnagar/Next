'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TaskDetailPage({ params }) {
  const [task, setTask] = useState(null);
  const router = useRouter();

  useEffect(() => {
    params.then(p => {
      fetch(`/api/tasks/${p.id}`)
        .then(r => r.json())
        .then(setTask);
    });
  }, [params]);

  const handleDelete = async () => {
    if (!confirm('تأكيد الحذف؟')) return;
    const { id } = await params;
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    router.push('/tasks');
  };

  const handleEdit = async () => {
    const { id } = await params;
    router.push(`/tasks/edit/${id}`);
  };

  if (!task) return <div className="text-center py-20">جاري التحميل...</div>;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link href="/tasks" className="text-indigo-600 hover:underline mb-6 inline-block">← رجوع</Link>
      
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4">{task.content}</h1>
        <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${task.done ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
          {task.done ? 'مكتملة' : 'جارية'}
        </span>
        
        <div className="flex gap-3 mt-8">
          <button onClick={handleEdit} className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            تعديل
          </button>
          <button onClick={handleDelete} className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700">
            حذف
          </button>
        </div>
      </div>
    </div>
  );
}