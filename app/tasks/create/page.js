'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateTaskPage() {
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });

    router.push('/tasks');
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link href="/tasks" className="text-indigo-600 hover:underline mb-6 inline-block">← رجوع</Link>
      
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">مهمة جديدة</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">المحتوى</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              rows="4"
              placeholder="اكتب المهمة..."
              required
            />
          </div>
          <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold">
            حفظ
          </button>
        </form>
      </div>
    </div>
  );
}