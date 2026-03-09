import { Music, Disc, Mic, Award } from 'lucide-react';

const generos = [
  {
    nombre: 'Pasillo',
    descripcion: 'Género musical tradicional ecuatoriano donde más brilló su voz',
    ejemplos: ['Fatalidad', 'Nuestro Juramento', 'Esposa'],
    color: 'from-amber-500 to-yellow-600'
  },
  {
    nombre: 'Bolero',
    descripcion: 'El género romántico que lo catapultó a la fama internacional',
    ejemplos: ['Ódiame', 'Te Esperaré', 'Reminiscencias'],
    color: 'from-rose-500 to-pink-600'
  },
  {
    nombre: 'Vals',
    descripcion: 'Interpretaciones melódicas de gran sentimiento',
    ejemplos: ['Para Ti Madrecita', 'No me toquen ese vals'],
    color: 'from-blue-500 to-cyan-600'
  },
  {
    nombre: 'Tangolero',
    descripcion: 'Su innovadora mezcla de tango y bolero con acento característico',
    ejemplos: ['Rondando tu esquina', 'El Infierno'],
    color: 'from-purple-500 to-violet-600'
  },
  {
    nombre: 'Ranchera',
    descripcion: 'Canciones mexicanas que interpretó con gran pasión',
    ejemplos: ['Ay Mexicanita', 'De cigarro en cigarro'],
    color: 'from-green-500 to-emerald-600'
  },
  {
    nombre: 'Cumbia',
    descripcion: 'Ritmos bailables al estilo mexicano',
    ejemplos: ['Cinco centavitos', 'Niégalo todo'],
    color: 'from-orange-500 to-red-600'
  }
];

const exitosPrincipales = [
  'Nuestro Juramento',
  'Ódiame',
  'Fatalidad',
  'Te Esperaré',
  'Reminiscencias',
  'Rondando tu Esquina',
  'El Infierno',
  'La Luz',
  'De Cigarro en Cigarro',
  'Ay Mexicanita',
  'Niégalo Todo',
  'Cinco Centavitos',
  'Mi Muchachita',
  'Botecito de Vela',
  'Hojas Muertas',
  'Amor de Pobre',
  'No Me Toquen Ese Vals',
  'El Mendigo',
  'Interrogación',
  'Cenizas'
];

const duetos = [
  { artista: 'Olimpo Cárdenas', descripcion: 'Compatriota ecuatoriano, grandes duetos románticos' },
  { artista: 'Daniel Santos', descripcion: 'El Inquieto Anacobero, legendario cantante puertorriqueño' },
  { artista: 'Alci Acosta', descripcion: 'Cantante colombiano de la época dorada del bolero' },
  { artista: 'Óscar Agudelo', descripcion: 'Cantante colombiano, duetos memorables' }
];

export default function Discografia() {
  return (
    <section id="discografia" className="py-20 px-4 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Discografía</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Más de 2,200 canciones grabadas en una carrera legendaria
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <Disc className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
            <div className="text-3xl font-bold text-[#d4af37]">2,200+</div>
            <div className="text-gray-400 text-sm">Canciones</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <Music className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
            <div className="text-3xl font-bold text-[#d4af37]">750+</div>
            <div className="text-gray-400 text-sm">LPs</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <Mic className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
            <div className="text-3xl font-bold text-[#d4af37]">6+</div>
            <div className="text-gray-400 text-sm">Géneros</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <Award className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
            <div className="text-3xl font-bold text-[#d4af37]">4+</div>
            <div className="text-gray-400 text-sm">Duetos</div>
          </div>
        </div>

        {/* Géneros */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#d4af37] mb-8 text-center">Géneros Musicales</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generos.map((genero, index) => (
              <div key={index} className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
                <div className={`h-2 w-full bg-gradient-to-r ${genero.color} rounded-full mb-4`} />
                <h4 className="text-xl font-semibold text-white mb-2">{genero.nombre}</h4>
                <p className="text-gray-400 text-sm mb-4">{genero.descripcion}</p>
                <div className="flex flex-wrap gap-2">
                  {genero.ejemplos.map((ejemplo, i) => (
                    <span key={i} className="px-3 py-1 bg-[#d4af37]/10 text-[#d4af37] text-xs rounded-full">
                      {ejemplo}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Éxitos Principales */}
        <div className="bg-[#141414] border border-[#333] rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#d4af37] mb-6 flex items-center gap-3">
            <Music className="w-6 h-6" />
            Éxitos Principales
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {exitosPrincipales.map((cancion, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 bg-[#0f0f0f] rounded-lg hover:bg-[#d4af37]/10 transition-colors cursor-pointer"
              >
                <span className="text-[#d4af37] font-bold text-sm">{index + 1}.</span>
                <span className="text-gray-300 text-sm">{cancion}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Duetos */}
        <div className="bg-[#141414] border border-[#333] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#d4af37] mb-6 flex items-center gap-3">
            <Mic className="w-6 h-6" />
            Duetos Legendarios
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {duetos.map((dueto, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-[#0f0f0f] rounded-xl">
                <div className="w-10 h-10 bg-[#d4af37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mic className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{dueto.artista}</h4>
                  <p className="text-gray-400 text-sm">{dueto.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
