export default function RecentAlbum({ album }) {
  if (!album) {
    return (
      <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
        <h2 className="text-gray-400 text-sm font-medium mb-4">Most Recent Album</h2>
        <div className="flex items-center gap-4">
          <div className="w-32 h-32 bg-gray-700 rounded flex-shrink-0 flex items-center justify-center text-gray-500">
            Album Cover
          </div>
          <div>
            <p className="text-gray-500 text-sm">No albums tracked yet</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-4">Most Recent Album</h2>
      <div className="flex items-center gap-4">
        {/* Album Cover */}
        <div className="w-32 h-32 bg-gray-700 rounded flex-shrink-0 flex items-center justify-center text-gray-500 text-xs">
          {album.imageUrl ? (
            <img src={album.imageUrl} alt={album.title} className="w-full h-full object-cover rounded" />
          ) : (
            'Album Cover'
          )}
        </div>

        {/* Album Info */}
        <div className="flex-1">
          <h3 className="text-white text-2xl font-bold mb-1">{album.title}</h3>
          <p className="text-gray-400 text-lg mb-2">{album.artist}</p>
          <div className="flex gap-3 text-sm">
            <span className="text-gray-500">{album.genre}</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-500">{album.dateListened}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
