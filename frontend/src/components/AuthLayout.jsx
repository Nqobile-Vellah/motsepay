export default function AuthLayout({ children }) {
  return (
    <div className="bg-bg min-h-screen flex flex-col px-4">
      {/* Fixed top padding instead of vertical centering */}
      <div className="pt-16 pb-8 w-full max-w-md mx-auto">
        <div className="bg-surface rounded-2xl shadow-lg w-full p-8">
          {children}
        </div>
      </div>
    </div>
  );
}