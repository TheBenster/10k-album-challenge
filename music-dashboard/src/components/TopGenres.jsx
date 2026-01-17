export default function TopGenres({ genres, limit = 10 }) {
  const sortedGenres = Object.entries(genres)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit);

  const maxCount = sortedGenres.length > 0 ? sortedGenres[0][1] : 0;

  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <h2 className="text-white text-xl font-semibold mb-4">Top Genres</h2>

      {sortedGenres.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No genres tracked yet</p>
      ) : (
        <div className="space-y-3">
          {sortedGenres.map(([genre, count], index) => {
            const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
            return (
              <div key={genre} className="space-y-1">
                <div className="flex justify-between items-baseline text-sm">
                  <div className="flex items-baseline gap-2">
                    <span className="text-gray-500 text-xs w-5">#{index + 1}</span>
                    <span className="text-gray-300 font-medium">{genre}</span>
                  </div>
                  <span className="text-white font-semibold">{count}</span>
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
