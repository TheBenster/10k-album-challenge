export default function TopBands({ bands, limit = 10 }) {
  const sortedBands = Object.entries(bands)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit);

  const maxCount = sortedBands.length > 0 ? sortedBands[0][1] : 0;

  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <h2 className="text-white text-xl font-semibold mb-4">Top Artists</h2>

      {sortedBands.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No artists tracked yet</p>
      ) : (
        <div className="space-y-3">
          {sortedBands.map(([artist, count], index) => {
            const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
            return (
              <div key={artist} className="space-y-1">
                <div className="flex justify-between items-baseline text-sm">
                  <div className="flex items-baseline gap-2">
                    <span className="text-gray-500 text-xs w-5">#{index + 1}</span>
                    <span className="text-gray-300 font-medium">{artist}</span>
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
