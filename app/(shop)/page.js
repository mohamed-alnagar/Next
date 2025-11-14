import ItemBox from '../components/ItemBox';

export const revalidate = 3600;

async function fetchItems() {
  const res = await fetch('https://fakestoreapi.com/products');
  return res.json();
}

export default async function HomePage() {
  const items = await fetchItems();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">تصفح المنتجات</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(item => (
          <ItemBox key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}