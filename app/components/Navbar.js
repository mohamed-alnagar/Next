import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">
            🛍️ المتجر الإلكتروني
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-indigo-200">المنتجات</Link>
            <Link href="/tasks" className="hover:text-indigo-200">المهام</Link>
            <Link href="/signin" className="hover:text-indigo-200">دخول</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}