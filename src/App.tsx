import { useState, useEffect } from 'react';
import { VideoCard, VideoSkeleton } from './components/VideoGrid';

const API_URL = 'https://api.freeapi.app/api/v1/public/youtube/videos';

function App() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        const json = await response.json();
        if (json.success) {
          setVideos(json.data.data);
        } else {
          setError('Could not load the gallery');
        }
      } catch (err) {
        setError('Connection error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', color: 'var(--text)', paddingBottom: '80px' }}>
      {/* Minimalist Header */}
      <header style={{ 
        padding: '60px 5% 40px', 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent)', borderRadius: '2px' }} />
          <span style={{ fontSize: '14px', fontWeight: '700', letterSpacing: '2px', color: 'var(--accent)' }}>GALLERY</span>
        </div>
        <h1 style={{ fontSize: '42px', fontWeight: '800', letterSpacing: '-1.5px' }}>Video Collection</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '16px', maxWidth: '600px' }}>
          Explore our latest video content curated for quality and impact.
        </p>
      </header>

      {/* Video Grid */}
      <main style={{ 
        padding: '0 5%', 
        maxWidth: '1400px', 
        margin: '0 auto'
      }}>
        {error ? (
          <div style={{ textAlign: 'center', padding: '100px', color: 'var(--accent)' }}>
            {error}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '48px 24px'
          }}>
            {loading ? (
              Array.from({ length: 12 }).map((_, i) => <VideoSkeleton key={i} />)
            ) : (
              videos.map((video) => (
                <VideoCard key={video.items.id} video={video} />
              ))
            )}
          </div>
        )}
      </main>

      <footer style={{ 
        marginTop: '100px', 
        padding: '40px 5%', 
        borderTop: '1px solid var(--border)', 
        textAlign: 'center',
        color: 'var(--text-dim)',
        fontSize: '14px'
      }}>
        &copy; 2026 Video Gallery Experience
      </footer>
    </div>
  );
}

export default App;
