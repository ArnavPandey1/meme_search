import { useEffect, useState } from "react";
import MemeCard from "../components/MemeCard";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        setMemes(data.data.memes);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load memes");
        setLoading(false);
      });
  }, []);

  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* Search Section */}
        <div className="mb-6 flex justify-center">
          <div className="w-full md:w-2/3 lg:w-1/2">
            <div className="relative flex items-center shadow-lg rounded-full overflow-hidden bg-white hover:shadow-xl transition-shadow">
              <input
                type="text"
                placeholder="Search memes... (e.g., Drake, Distracted)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 outline-none text-gray-800 placeholder-gray-400 text-sm"
              />
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 hover:from-blue-700 hover:to-purple-700 transition-all">
                🔍
              </button>
            </div>
            <p className="text-center text-xs text-gray-500 mt-1">
              {memes.length > 0 && `${filteredMemes.length} of ${memes.length} memes found`}
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center min-h-64">
            <div className="animate-spin">
              <span className="text-4xl">⏳</span>
            </div>
            <p className="ml-3 text-sm text-gray-600 font-medium">Loading memes...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center text-sm text-red-600 bg-red-50 p-4 rounded-lg">
            ❌ {error}
          </div>
        )}

        {/* Memes Grid */}
        {!loading && !error && filteredMemes.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 animate-fadeIn">
            {filteredMemes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredMemes.length === 0 && memes.length > 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-2">😅</p>
            <p className="text-base text-gray-600 font-medium mb-1">No memes found</p>
            <p className="text-sm text-gray-500">Try searching with different keywords</p>
          </div>
        )}
      </div>
    </div>
  );
}
