export default function SigninPage() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">تسجيل الدخول</h1>
      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2">البريد</label>
          <input 
            type="email" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">كلمة السر</label>
          <input 
            type="password" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            placeholder="••••••••"
          />
        </div>
        <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold">
          دخول
        </button>
      </form>
    </div>
  );
}