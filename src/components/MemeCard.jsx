import { useState } from "react";

export default function MemeCard({ meme }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = meme.url;
    link.download = `${meme.name}.png`;
    link.click();
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer h-full flex flex-col"
    >
      {/* Image Container */}
      <div className="relative bg-gradient-to-br from-gray-100 to-gray-50 h-32 flex items-center justify-center overflow-hidden">
        <img
          src={meme.url}
          alt={meme.name}
          className="w-full h-full object-contain p-1 group-hover:scale-110 transition-transform duration-300"
        />
        {/* Overlay on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 transition-all">
            <button
              onClick={handleDownload}
              className="bg-white text-gray-800 px-2 py-1 rounded text-xs font-semibold hover:bg-gray-100 transition-colors transform hover:scale-110"
              title="Download meme"
            >
              ⬇️ Download
            </button>
          </div>
        )}
      </div>

      {/* Text Content */}
      <div className="flex-1 p-2 flex flex-col justify-between">
        <h3 className="text-center font-semibold text-gray-800 line-clamp-2 text-xs group-hover:text-purple-600 transition-colors">
          {meme.name}
        </h3>
        <div className="text-xs text-gray-400 text-center mt-1">
          {meme.box_count} boxes
        </div>
      </div>
    </div>
  );
}
