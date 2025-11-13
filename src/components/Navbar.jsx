export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-3 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-center gap-2">
        <span className="text-2xl">🎬</span>
        <h1 className="text-2xl font-black text-white tracking-tight">
          Meme Search
        </h1>
        <span className="text-2xl">😂</span>
      </div>
    </nav>
  );
}
