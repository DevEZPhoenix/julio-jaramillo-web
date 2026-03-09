import { User, MapPin, Calendar, Heart } from 'lucide-react';

export default function Biografia() {
  return (
    <section id="biografia" className="py-20 px-4 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gold-text mb-4">Biografía</h2>
          <div className="section-divider w-32 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            La historia de una voz que conquistó América Latina
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info Cards */}
          <div className="space-y-6">
            <div className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-[#d4af37] font-semibold">Nombre Completo</h3>
                  <p className="text-gray-300">Julio Alfredo Jaramillo Laurido</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-[#d4af37] font-semibold">Nacimiento</h3>
                  <p className="text-gray-300">1 de octubre de 1935</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-[#d4af37] font-semibold">Lugar de Nacimiento</h3>
                  <p className="text-gray-300">Guayaquil, Ecuador</p>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-[#333] rounded-xl p-6 card-hover">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-[#d4af37] font-semibold">Fallecimiento</h3>
                  <p className="text-gray-300">9 de febrero de 1978 (42 años)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Biography Text */}
          <div className="space-y-6">
            <div className="bg-[#141414] border border-[#333] rounded-xl p-8">
              <h3 className="text-2xl font-bold text-[#d4af37] mb-6">Su Historia</h3>
              
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Julio Jaramillo nació el 1 de octubre de 1935 en Guayaquil, Ecuador. 
                  Desde muy joven mostró un talento excepcional para la música, a pesar de 
                  enfrentar problemas de salud en su infancia que no le impidieron desarrollar 
                  su pasión por el canto.
                </p>
                
                <p>
                  Su carrera comenzó en 1952 cuando fue invitado por el <strong className="text-[#d4af37]">Trío Los Soberanos</strong> a 
                  grabar una marcha política. Sin embargo, fue en 1956 cuando alcanzó la fama 
                  internacional con el pasillo <strong className="text-[#d4af37]">"Fatalidad"</strong>, seguido por su himno más 
                  famoso: <strong className="text-[#d4af37]">"Nuestro Juramento"</strong>.
                </p>
                
                <p>
                  Conocido como <strong className="text-[#d4af37]">"El Ruiseñor de América"</strong>, <strong className="text-[#d4af37]">"JJ"</strong> o 
                  <strong className="text-[#d4af37]"> "Míster Juramento"</strong>, Jaramillo grabó más de 
                  <strong className="text-[#d4af37]"> 2,200 canciones</strong> en diversos géneros como pasillo, 
                  bolero, vals, ranchera y tango.
                </p>
                
                <p>
                  Su voz melancólica y apasionada conquistó países como Colombia, Venezuela, 
                  Perú, México, Argentina y Uruguay. En Venezuela llegó a ser conocido como 
                  <strong className="text-[#d4af37]"> "El pégalo todo"</strong> por ser el mayor vendedor de discos del país.
                </p>
                
                <p>
                  A pesar de sus éxitos, su vida estuvo marcada por conflictos personales y 
                  problemas de salud. Falleció el 9 de febrero de 1978 en Guayaquil, a los 
                  42 años, debido a un paro cardíaco tras ser operado de la vesícula. Su 
                  sepelio fue multitudinario, con miles de personas despidiendo a su ídolo.
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/5 border-l-4 border-[#d4af37] rounded-r-xl p-6">
              <p className="text-[#d4af37] italic text-lg mb-2">
                "La fecha de su nacimiento fue declarada Día de la Música Nacional en Ecuador. 
                Calles, avenidas, parques, colegios y un museo llevan su nombre."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
