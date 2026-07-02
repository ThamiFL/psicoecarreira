// =====================================================================
// Videos
/// =====================================================================

import { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '../UI/Icon';

function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;

  return (
    <div className="video-card">
      {isPlaying ? (
        <iframe
          className="video-card__frame"
          src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="video-card__thumb"
          onClick={() => setIsPlaying(true)}
          aria-label={`Reproduzir vídeo: ${video.title}`}
          style={{ backgroundImage: `url(${thumbnailUrl})` }}
        >
          <span className="video-card__play">
            <Icon name="arrowRight" size={22} />
          </span>
        </button>
      )}

      <div className="video-card__info">
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </div>
    </div>
  );
}

VideoCard.propTypes = {
  video: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default VideoCard;
