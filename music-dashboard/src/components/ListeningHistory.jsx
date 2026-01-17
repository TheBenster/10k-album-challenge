export default function ListeningHistory({ history }) {
  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <h2 className="text-white text-xl font-semibold mb-4">
        Listening History
        <span className="text-gray-500 text-sm font-normal ml-2">
          ({history.length.toLocaleString()} albums)
        </span>
      </h2>

      {/* History List */}
      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {history.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-2">Waiting for Spotify data import</p>
            <p className="text-gray-600 text-sm">Your listening history will appear here</p>
          </div>
        ) : (
          history.map((album) => (
            <div
              key={album.id}
              className="flex items-center gap-4 bg-gray-800 p-3 rounded hover:bg-gray-750 transition-colors"
            >
              {/* Album Cover */}
              <div className="w-12 h-12 bg-gray-700 rounded flex-shrink-0 flex items-center justify-center text-gray-500 text-xs">
                {album.imageUrl ? (
                  <img src={album.imageUrl} alt={album.title} className="w-full h-full object-cover rounded" />
                ) : (
                  'IMG'
                )}
              </div>

              {/* Album Info */}
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">{album.title}</p>
                <p className="text-gray-400 text-xs truncate">{album.artist}</p>
                <div className="flex gap-3 mt-1">
                  <span className="text-gray-500 text-xs">{album.genre}</span>
                  <span className="text-gray-500 text-xs">•</span>
                  <span className="text-gray-500 text-xs">{album.dateListened}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
