import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return Array.from({ length: 20 }, (_, i) => ({ id: String(i + 1) }));
}

async function fetchItem(itemId) {
  const res = await fetch(`https://fakestoreapi.com/products/${itemId}`);
  if (!res.ok) return null;
  return res.json();
}

export default async function ItemPage({ params }) {
  const { id } = await params;
  const item = await fetchItem(id);
  
  if (!item) notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <Link href="/" className="text-indigo-600 hover:underline mb-6 inline-block">
        ← الرجوع
      </Link>
      
      <div className="bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-xl p-6 flex items-center justify-center">
          <img src={item.image} alt={item.title} className="max-h-80 object-contain" />
        </div>
        
        <div>
          <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            {item.category}
          </span>
          <h1 className="text-3xl font-bold mt-3 mb-4">{item.title}</h1>
          <p className="text-gray-600 mb-6">{item.description}</p>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold text-indigo-600">${item.price}</span>
            <span className="text-sm text-gray-500">⭐ {item.rating.rate} ({item.rating.count})</span>
          </div>
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold">
            أضف إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
}