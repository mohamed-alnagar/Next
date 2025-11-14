import Link from 'next/link';

export default function ItemBox({ item }) {
  return (
    <Link href={`/items/${item.id}`}>
      <div className="bg-white border rounded-xl p-4 hover:shadow-xl transition-all cursor-pointer">
        <div className="h-48 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
          <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
        </div>
        <h3 className="font-bold text-gray-800 mb-2 h-12 overflow-hidden">{item.title}</h3>
        <p className="text-2xl font-bold text-indigo-600">${item.price}</p>
        <div className="text-sm text-gray-500 mt-1">⭐ {item.rating.rate}</div>
      </div>
    </Link>
  );
}