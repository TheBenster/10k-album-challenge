import { useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import RainBackground from './components/RainBackground';
import RecentAlbum from './components/RecentAlbum';
import StatCard from './components/StatCard';
import TopGenres from './components/TopGenres';
import TopBands from './components/TopBands';
import ListeningHistory from './components/ListeningHistory';

const LISTENING_GOAL = 10000;

function App() {
  const [history, setHistory] = useLocalStorage('listeningHistory', []);
  const [totalListened, setTotalListened] = useLocalStorage('totalListened', 9400);

  // Calculate stats
  const stats = useMemo(() => {
    const albumsRemaining = LISTENING_GOAL - totalListened;

    // Get most recent album
    const mostRecent = history.length > 0 ? history[0] : null;

    // Count genres
    const genreCounts = history.reduce((acc, album) => {
      acc[album.genre] = (acc[album.genre] || 0) + 1;
      return acc;
    }, {});

    // Count artists/bands
    const artistCounts = history.reduce((acc, album) => {
      acc[album.artist] = (acc[album.artist] || 0) + 1;
      return acc;
    }, {});

    return {
      mostRecent,
      albumsRemaining,
      genreCounts,
      artistCounts,
    };
  }, [history, totalListened]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 p-8 relative overflow-hidden">
      {/* Animated Rain Background */}
      <RainBackground />

      {/* Main Content - positioned above background */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">The 10K Album Challenge</h1>
          <p className="text-gray-400 text-lg">Tracking the journey to 10,000 albums</p>
        </header>

        {/* Top Section - Recent Album */}
        <div className="mb-6">
          <RecentAlbum album={stats.mostRecent} />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total Albums Listened" value={totalListened} />
          <StatCard title="Albums Remaining" value={stats.albumsRemaining} />
          <StatCard title="Listening Goal" value={LISTENING_GOAL} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TopGenres genres={stats.genreCounts} limit={10} />
          <TopBands bands={stats.artistCounts} limit={10} />
        </div>

        {/* Listening History */}
        <ListeningHistory history={history} />
      </div>
    </div>
  );
}

export default App;
