import { useState, useRef } from 'react';
import { Play, Pause, Music, Volume2, Heart } from 'lucide-react';

interface Cancion {
  id: number;
  titulo: string;
  genero: string;
  duracion: string;
  audioUrl: string;
}

const canciones: Cancion[] = [
  {
    id: 1,
    titulo: 'Nuestro Juramento',
    genero: 'Pasillo',
    duracion: '3:16',
    audioUrl: '/public/music/NuestroJuramento.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 2,
    titulo: 'Ódiame',
    genero: 'Bolero',
    duracion: '2:54',
    audioUrl: '/public/music/Odiame.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 3,
    titulo: 'Fatalidad',
    genero: 'Pasillo',
    duracion: '3:12',
    audioUrl: '/public/music/Fatalidad.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 4,
    titulo: 'Te Esperaré',
    genero: 'Bolero',
    duracion: '2:34',
    audioUrl: '/public/music/TeEsperare.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 5,
    titulo: 'Rondando tu Esquina',
    genero: 'Tangolero',
    duracion: '2:32',
    audioUrl: '/public/music/RondandoTuEsquina.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 6,
    titulo: 'De Cigarro en Cigarro',
    genero: 'Ranchera',
    duracion: '3:05',
    audioUrl: '/public/music/DeCigarroEnCigarro.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 7,
    titulo: 'Ay Mexicanita',
    genero: 'Ranchera',
    duracion: '3:36',
    audioUrl: '/public/music/AyMexicanita.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  },
  {
    id: 8,
    titulo: 'Pobre Mi Madre Querida',
    genero: 'Vals',
    duracion: '3:04',
    audioUrl: '/public/music/PobreMiMadreQuerida.mp3' // Asegúrate de colocar el archivo en la carpeta pública
  }
];

export default function Musica() {
  const [currentSong, setCurrentSong] = useState<Cancion | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSong = (cancion: Cancion) => {
    if (currentSong?.id === cancion.id) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      setCurrentSong(cancion);
      setIsPlaying(true);
      setProgress(0);
      // Audio will play when ref updates
      setTimeout(() => {
        audioRef.current?.play();
      }, 100);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const progress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(progress);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <section id="musica" className="py-20 px-4 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Música</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Escucha los grandes éxitos del Ruiseñor de América
          </p>
        </div>

        {/* Audio Player (Hidden) */}
        {currentSong && (
          <audio
            ref={audioRef}
            src={currentSong.audioUrl}
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
          />
        )}

        {/* Now Playing */}
        {currentSong && (
          <div className="bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/30 rounded-xl p-6 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center play-button">
                <Music className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">{currentSong.titulo}</h3>
                <p className="text-[#d4af37]">{currentSong.genero}</p>
              </div>
              <button
                onClick={() => playSong(currentSong)}
                className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center hover:bg-[#f4e5c2] transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-[#0a0a0a]" />
                ) : (
                  <Play className="w-6 h-6 text-[#0a0a0a] ml-1" />
                )}
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm">0:00</span>
              <div className="flex-1 h-2 bg-[#333] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#d4af37] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-gray-400 text-sm">{currentSong.duracion}</span>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3 mt-4">
              <Volume2 className="w-5 h-5 text-gray-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="flex-1 h-2 bg-[#333] rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #d4af37 0%, #d4af37 ${volume * 100}%, #333 ${volume * 100}%, #333 100%)`
                }}
              />
            </div>
          </div>
        )}

        {/* Song List */}
        <div className="space-y-3">
          {canciones.map((cancion) => (
            <div
              key={cancion.id}
              onClick={() => playSong(cancion)}
              className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                currentSong?.id === cancion.id
                  ? 'bg-[#d4af37]/20 border border-[#d4af37]/50'
                  : 'bg-[#141414] border border-[#333] hover:bg-[#1a1a1a]'
              }`}
            >
              <button
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  currentSong?.id === cancion.id && isPlaying
                    ? 'bg-[#d4af37]'
                    : 'bg-[#d4af37]/10 hover:bg-[#d4af37]/30'
                }`}
              >
                {currentSong?.id === cancion.id && isPlaying ? (
                  <Pause className="w-5 h-5 text-[#0a0a0a]" />
                ) : (
                  <Play className="w-5 h-5 text-[#d4af37] ml-0.5" />
                )}
              </button>

              <div className="flex-1">
                <h4 className={`font-semibold ${
                  currentSong?.id === cancion.id ? 'text-[#d4af37]' : 'text-white'
                }`}>
                  {cancion.titulo}
                </h4>
                <p className="text-gray-400 text-sm">{cancion.genero}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-gray-500 text-sm">{cancion.duracion}</span>
                <button className="text-gray-500 hover:text-[#d4af37] transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            * Estas Son Canciones Oficiales de Julio Jaramillo, Si Gustan dejar su apoyo, pueden visitar sus cuentas oficiales.
          </p>
        </div>
      </div>
    </section>
  );
}
