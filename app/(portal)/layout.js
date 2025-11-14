export default function PortalLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-6">
      {children}
    </div>
  );
}