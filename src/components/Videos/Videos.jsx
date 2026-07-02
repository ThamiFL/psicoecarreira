// =====================================================================
// Videos.jsx
// =====================================================================

import { videos } from '../../data/videos';
import SectionHeading from '../UI/SectionHeading';
import VideoCard from './VideoCard';
import './Videos.scss';

function Videos() {
  return (
    <section id="videos" className="videos">
      <div className="videos__container">
        <SectionHeading eyebrow="Vídeos" title="Conteúdo em vídeo" />

        <div className="videos__grid">
          {videos.map((video) => (
            <VideoCard key={`${video.id}-${video.title}`} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Videos;
