import { useState } from 'react';
import { Play, Film, Youtube, Video, X } from 'lucide-react';

interface VideoItem {
  id: number;
  titulo: string;
  descripcion: string;
  thumbnail: string;
  embedUrl: string;
  tipo: 'performance' | 'documental' | 'entrevista';
}

const videos: VideoItem[] = [
  {
    id: 1,
    titulo: 'Nuestro Juramento - En Vivo',
    descripcion: 'Presentación histórica de su canción más emblemática',
    thumbnail: 'https://img.youtube.com/vi/XT6G6-s4lUU/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/XT6G6-s4lUU?si=i--QEVVHwbu6R21',
    tipo: 'performance'
  },
  {
    id: 2,
    titulo: 'Documental: El Ruiseñor de América',
    descripcion: 'Biografía completa de Julio Jaramillo',
    thumbnail: 'https://img.youtube.com/vi/08lxVolb7U4/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/08lxVolb7U4?si=-b_xZ4t2ecmR8J4K',
    tipo: 'documental'
  },
  {
    id: 3,
    titulo: 'Ódiame - Video Oficial',
    descripcion: 'Uno de sus boleros más famosos',
    thumbnail: 'https://img.youtube.com/vi/Zv5joZe8VUg/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Zv5joZe8VUg?si=uJ3W9aipK8Y91Um2',
    tipo: 'performance'
  },
  {
    id: 4,
    titulo: 'Entrevista en México',
    descripcion: 'Rara entrevista durante su estadía en México',
    thumbnail: 'https://img.youtube.com/vi/uVZZvU27IEI/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/uVZZvU27IEI?si=CL7wlYIElqZyq_51',
    tipo: 'entrevista'
  },
  {
    id: 5,
    titulo: 'Fatalidad',
    descripcion: 'El pasillo que lo catapultó a la fama',
    thumbnail: 'https://img.youtube.com/vi/wptHm5hn-to/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/wptHm5hn-to?si=uwed1cS2kl48iAIw',
    tipo: 'performance'
  },
  {
    id: 6,
    titulo: 'Homenaje Nacional',
    descripcion: 'Musica en Homenaje a Julio Jaramillo por Fernando Artieda',
    thumbnail: 'https://img.youtube.com/vi/8p7-NvdgtkE/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/8p7-NvdgtkE?si=XHlyyo_ERECBnkf5',
    tipo: 'performance'
  }
];

const getTipoIcon = (tipo: string) => {
  switch (tipo) {
    case 'performance':
      return <Film className="w-4 h-4" />;
    case 'documental':
      return <Video className="w-4 h-4" />;
    case 'entrevista':
      return <Youtube className="w-4 h-4" />;
    default:
      return <Play className="w-4 h-4" />;
  }
};

const getTipoLabel = (tipo: string) => {
  switch (tipo) {
    case 'performance':
      return 'Presentación';
    case 'documental':
      return 'Documental';
    case 'entrevista':
      return 'Entrevista';
    default:
      return 'Video';
  }
};

export default function Videos() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  return (
    <section id="videos" className="py-20 px-4 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Videos</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Revive las presentaciones y documentales del Ruiseñor de América
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="group bg-[#141414] border border-[#333] rounded-xl overflow-hidden card-hover cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.titulo}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center play-button">
                    <Play className="w-8 h-8 text-[#0a0a0a] ml-1" />
                  </div>
                </div>
                {/* Type Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 bg-black/70 rounded-full">
                  {getTipoIcon(video.tipo)}
                  <span className="text-xs text-white">{getTipoLabel(video.tipo)}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#d4af37] transition-colors">
                  {video.titulo}
                </h3>
                <p className="text-gray-400 text-sm">{video.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setSelectedVideo(null)}
          >
            <div 
              className="relative w-full max-w-4xl bg-[#141414] rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-[#d4af37] hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Video Player */}
              <div className="aspect-video">
                <iframe
                  src={selectedVideo.embedUrl}
                  title={selectedVideo.titulo}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Video Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  {getTipoIcon(selectedVideo.tipo)}
                  <span className="text-[#d4af37] text-sm">{getTipoLabel(selectedVideo.tipo)}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.titulo}</h3>
                <p className="text-gray-400">{selectedVideo.descripcion}</p>
              </div>
            </div>
          </div>
        )}

        {/* Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full">
            <Youtube className="w-5 h-5 text-[#d4af37]" />
            <span className="text-gray-300">
              Más videos disponibles en el canal oficial de YouTube
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
