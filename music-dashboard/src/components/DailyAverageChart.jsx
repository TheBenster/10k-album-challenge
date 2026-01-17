import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DailyAverageChart({ history }) {
  // Calculate albums per day
  const albumsByDate = history.reduce((acc, album) => {
    const date = album.dateListened;
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  // Convert to array and sort by date
  const chartData = Object.entries(albumsByDate)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-30); // Last 30 days

  // Calculate average
  const totalAlbums = history.length;
  const dates = [...new Set(history.map(a => a.dateListened))];
  const average = dates.length > 0 ? (totalAlbums / dates.length).toFixed(2) : 0;

  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white text-xl font-semibold">Daily Listening Trend</h2>
        <div className="text-right">
          <p className="text-gray-400 text-xs">Average per day</p>
          <p className="text-white text-2xl font-bold">{average}</p>
        </div>
      </div>

      {chartData.length === 0 ? (
        <p className="text-gray-500 text-center py-12">Start tracking albums to see your trends</p>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis
              dataKey="date"
              stroke="#888"
              tick={{ fill: '#888', fontSize: 12 }}
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '6px',
                color: '#fff'
              }}
              labelFormatter={(date) => new Date(date).toLocaleDateString()}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#6b7280"
              strokeWidth={2}
              dot={{ fill: '#6b7280', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
