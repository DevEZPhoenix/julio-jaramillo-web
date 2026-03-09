import { Trophy, Star, Disc, Mic2, Award, Globe } from 'lucide-react';

const hitos = [
  {
    year: '1952',
    title: 'Inicios Musicales',
    description: 'Es invitado por el Trío Los Soberanos a grabar una marcha política para un candidato presidencial.',
    icon: Mic2
  },
  {
    year: '1954',
    title: 'Primer Disco',
    description: 'Grabó su primer disco con la canción "Pobre Mi Madre Querida" en dúo con Fresia Saavedra.',
    icon: Disc
  },
  {
    year: '1956',
    title: 'Fama Internacional',
    description: 'Alcanza la fama con el pasillo "Fatalidad", grabado para el sello Ónix.',
    icon: Star
  },
  {
    year: '1958',
    title: 'Nuestro Juramento',
    description: 'La canción "Nuestro Juramento" se convierte en su mayor éxito y himno de su carrera.',
    icon: Trophy
  },
  {
    year: '1960',
    title: 'Debut en México',
    description: 'Se presenta por primera vez en el Teatro Blanquita de México el 6 de octubre.',
    icon: Globe
  },
  {
    year: '1963',
    title: 'Discos de Oro',
    description: 'Recibe discos de oro por sus ventas en México, Venezuela y Ecuador.',
    icon: Award
  },
  {
    year: '1965',
    title: 'Cine Mexicano',
    description: 'Participa cantando en la película mexicana "Fiebre de Juventud" de Alfonso Corona.',
    icon: Star
  },
  {
    year: '1970',
    title: 'Éxito en Venezuela',
    description: 'Es apodado "El pégalo todo" en Venezuela por ser el mayor vendedor de discos del país.',
    icon: Trophy
  },
  {
    year: '1974',
    title: 'Regreso Triunfal',
    description: 'El tema "La Luz" lo convierte en un éxito internacional y le abre las puertas de México nuevamente.',
    icon: Disc
  },
  {
    year: '1976',
    title: 'Regreso a Ecuador',
    description: 'Vuelve a Guayaquil luego de 8 años de ausencia, recibido por multitudes.',
    icon: Globe
  }
];

export default function Hitos() {
  return (
    <section id="hitos" className="py-20 px-4 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Hitos de su Carrera</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Los momentos más importantes en la vida del Ruiseñor de América
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full timeline-line rounded-full hidden md:block" />
          
          {/* Mobile Line */}
          <div className="absolute left-4 w-1 h-full timeline-line rounded-full md:hidden" />

          {/* Hitos */}
          <div className="space-y-12">
            {hitos.map((hito, index) => {
              const Icon = hito.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={hito.year}
                  className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
                      <span className="text-[#d4af37] text-2xl font-bold">{hito.year}</span>
                      <h3 className="text-xl font-semibold text-white mt-2 mb-3">{hito.title}</h3>
                      <p className="text-gray-400">{hito.description}</p>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 z-10">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
                      <Icon className="w-6 h-6 text-[#0a0a0a]" />
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <div className="text-4xl font-bold text-[#d4af37] mb-2">2,200+</div>
            <div className="text-gray-400">Canciones Grabadas</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <div className="text-4xl font-bold text-[#d4af37] mb-2">750+</div>
            <div className="text-gray-400">Álbumes LPs</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <div className="text-4xl font-bold text-[#d4af37] mb-2">10+</div>
            <div className="text-gray-400">Países Conquistados</div>
          </div>
          <div className="bg-[#141414] border border-[#333] rounded-xl p-6 text-center card-hover">
            <div className="text-4xl font-bold text-[#d4af37] mb-2">26</div>
            <div className="text-gray-400">Años de Carrera</div>
          </div>
        </div>
      </div>
    </section>
  );
}
