'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditTaskPage({ params }) {
  const [content, setContent] = useState('');
  const router = useRouter();

  useEffect(() => {
    params.then(p => {
      fetch(`/api/tasks/${p.id}`)
        .then(r => r.json())
        .then(task => setContent(task.content));
    });
  }, [params]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { id } = await params;
    
    await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });

    router.push(`/tasks/${id}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link href="/tasks" className="text-indigo-600 hover:underline mb-6 inline-block">← رجوع</Link>
      
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">تعديل المهمة</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">المحتوى</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              rows="4"
              required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
            تحديث
          </button>
        </form>
      </div>
    </div>
  );
}