import { formatViews, formatRelativeTime, formatDuration } from '../utils';

interface VideoProps {
  video: any;
}

export const VideoCard = ({ video }: VideoProps) => {
  const { snippet, contentDetails, statistics } = video.items;
  const videoId = video.items.id;
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  
  return (
    <a 
      href={youtubeUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="card animate-up"
      style={{ textDecoration: 'none' }}
    >
      <div className="card-media">
        <img 
          src={snippet.thumbnails.maxres?.url || snippet.thumbnails.high?.url} 
          alt={snippet.title}
          className="card-img"
        />
        <div className="card-badge">{formatDuration(contentDetails.duration)}</div>
        <div className="like-badge">
           {parseInt(statistics.likeCount).toLocaleString()} likes
        </div>
      </div>
      
      <div className="card-info">
        <div className="text-content">
          <div className="card-header">
            <h3 className="title">{snippet.title}</h3>
          </div>
          
          <div className="meta">
            <span className="channel">{snippet.channelTitle}</span>
            <span className="dot">•</span>
            <span className="views">{formatViews(statistics.viewCount)}</span>
            <span className="dot">•</span>
            <span className="time">{formatRelativeTime(snippet.publishedAt)}</span>
          </div>

          <div className="tags-container">
            {snippet.tags?.slice(0, 3).map((tag: string) => (
              <span key={tag} className="tag-pill">#{tag}</span>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        .card {
          display: flex;
          flex-direction: column;
          gap: 20px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          border-radius: 12px;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card:hover .card-img {
          transform: scale(1.08);
        }
        .card-badge {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background: rgba(0,0,0,0.85);
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          backdrop-filter: blur(4px);
        }
        .like-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(229, 9, 20, 0.9);
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(-5px);
          transition: all 0.3s ease;
        }
        .card:hover .like-badge {
          opacity: 1;
          transform: translateY(0);
        }
        .card-info {
          display: flex;
          padding: 0 4px;
        }
        .text-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .title {
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
          color: var(--text);
          display: -webkit-box;
          WebkitLineClamp: 2;
          WebkitBoxOrient: vertical;
          overflow: hidden;
          letter-spacing: -0.2px;
        }
        .meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-dim);
          font-weight: 500;
        }
        .dot {
          font-size: 12px;
          opacity: 0.4;
        }
        .channel {
          color: var(--accent);
          font-weight: 600;
        }
        .tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }
        .tag-pill {
          font-size: 11px;
          color: var(--text-dim);
          background: var(--surface);
          padding: 2px 8px;
          border-radius: 40px;
          border: 1px solid var(--border);
          transition: all 0.2s;
        }
        .card:hover .tag-pill {
          border-color: var(--accent);
          color: var(--text);
        }
        @media (max-width: 768px) {
          .title { font-size: 16px; }
          .meta { font-size: 12px; }
        }
      `}</style>
    </a>
  );
};

export const VideoSkeleton = () => (
  <div className="card">
    <div className="card-media skeleton" />
    <div style={{ display: 'flex', gap: '12px' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '50%' }} className="skeleton" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ width: '100%', height: '14px', borderRadius: '4px' }} className="skeleton" />
        <div style={{ width: '60%', height: '12px', borderRadius: '4px' }} className="skeleton" />
      </div>
    </div>
  </div>
);
