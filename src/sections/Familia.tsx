import { Users, Heart, Circle, Baby } from 'lucide-react';

const esposas = [
  {
    nombre: 'María Rivera',
    tipo: 'Primer matrimonio legal (civil y eclesiástico)',
    periodo: 'Casados en Guayaquil, divorciados en junio de 1976',
    nota: 'Fue su primera y única esposa legal hasta el divorcio'
  },
  {
    nombre: 'Coralia Valle',
    tipo: 'Matrimonio civil en El Salvador',
    periodo: 'Años 1960',
    nota: 'El matrimonio fue anulado porque Jaramillo estaba casado en Ecuador. Fue transmitido por televisión en El Salvador.'
  },
  {
    nombre: 'Nancy Arroyo Henao',
    tipo: 'Última esposa',
    periodo: 'Casados en 1976 hasta su muerte en 1978',
    nota: 'Nacida en Ecuador, de padre ecuatoriano y madre colombiana, ambos artistas de circo. Lo acompañó durante los últimos 16 años de su vida.'
  }
];

const datosFamilia = [
  {
    icon: Baby,
    titulo: '27 Hijos',
    descripcion: 'Se le reconocen 27 hijos de diferentes relaciones, fruto de sus múltiples compromisos amorosos.'
  },
  {
    icon: Heart,
    titulo: 'Vida Alegre',
    descripcion: 'Conocido por su vida social intensa, con múltiples relaciones que le granjearon fama de conquistador.'
  },
  {
    icon: Circle,
    titulo: 'Compromisos',
    descripcion: 'Tuvo cinco compromisos reconocidos, aunque solo se casó legalmente dos veces.'
  },
  {
    icon: Users,
    titulo: 'Familia Extendida',
    descripcion: 'Su familia se extendió por varios países de Latinoamérica donde vivió y trabajó.'
  }
];

export default function Familia() {
  return (
    <section id="familia" className="py-20 px-4 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Vida Familiar</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Las relaciones y el legado personal del Ruiseñor de América
          </p>
        </div>

        {/* Family Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {datosFamilia.map((dato, index) => {
            const Icon = dato.icon;
            return (
              <div key={index} className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
                <div className="w-14 h-14 bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{dato.titulo}</h3>
                <p className="text-gray-400 text-sm">{dato.descripcion}</p>
              </div>
            );
          })}
        </div>

        {/* Wives Section */}
        <div className="bg-[#141414] border border-[#333] rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#d4af37] mb-8 flex items-center gap-3">
            <Circle className="w-6 h-6" />
            Matrimonios y Compromisos
          </h3>

          <div className="space-y-6">
            {esposas.map((esposa, index) => (
              <div 
                key={index}
                className="border-l-4 border-[#d4af37] pl-6 py-4 bg-[#0f0f0f] rounded-r-xl"
              >
                <h4 className="text-xl font-semibold text-white mb-2">{esposa.nombre}</h4>
                <p className="text-[#d4af37] text-sm mb-2">{esposa.tipo}</p>
                <p className="text-gray-400 text-sm mb-2">{esposa.periodo}</p>
                <p className="text-gray-500 text-sm italic">{esposa.nota}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="bg-gradient-to-r from-[#d4af37]/20 to-transparent border-l-4 border-[#d4af37] rounded-r-xl p-8">
          <p className="text-gray-300 text-lg italic mb-4">
            "Se casó dos veces legalmente y muchas otras de forma ilegal, dejando 27 hijos 
            en numerosos compromisos. Su vida alegre fue otro de los motivos por el que 
            llegó a ser reconocido más allá de su música."
          </p>
          <p className="text-[#d4af37] text-sm">
            — Biografía oficial de Julio Jaramillo
          </p>
        </div>

        {/* Legacy Note */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-xl px-8 py-6">
            <p className="text-gray-300 mb-2">
              Muchos de sus hijos siguieron sus pasos en el mundo artístico
            </p>
            <p className="text-[#d4af37] text-sm">
              El legado de Julio Jaramillo continúa a través de las generaciones
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
