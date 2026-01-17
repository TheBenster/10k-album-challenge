export default function GenreBreakdown({ genres }) {
  const total = Object.values(genres).reduce((sum, count) => sum + count, 0);

  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <h2 className="text-white text-xl font-semibold mb-4">Genres Listened</h2>

      {Object.keys(genres).length === 0 ? (
        <p className="text-gray-500 text-center py-8">No genres tracked yet</p>
      ) : (
        <div className="space-y-3">
          {Object.entries(genres)
            .sort(([, a], [, b]) => b - a)
            .map(([genre, count]) => {
              const percentage = total > 0 ? (count / total) * 100 : 0;
              return (
                <div key={genre} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{genre}</span>
                    <span className="text-gray-500">{count} albums</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-gray-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
