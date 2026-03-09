import { Music, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/julio-hero.jpg)' }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="fade-in-up">
          <Music className="w-12 h-12 mx-auto mb-6 text-[#d4af37]" />
        </div>
        
        <h1 className="fade-in-up stagger-1 text-5xl md:text-7xl lg:text-8xl font-bold mb-4 gold-text tracking-wide">
          Julio Jaramillo
        </h1>
        
        <p className="fade-in-up stagger-2 text-xl md:text-2xl lg:text-3xl text-[#d4af37] mb-4 font-light tracking-widest uppercase">
          El Ruiseñor de América
        </p>
        
        <p className="fade-in-up stagger-3 text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          1935 - 1978
        </p>
        
        <div className="fade-in-up stagger-4 flex flex-wrap justify-center gap-4 mb-12">
          <span className="px-4 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm">
            Pasillo
          </span>
          <span className="px-4 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm">
            Bolero
          </span>
          <span className="px-4 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm">
            Vals
          </span>
          <span className="px-4 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm">
            Tango
          </span>
        </div>
        
        <p className="fade-in-up stagger-5 text-gray-400 max-w-3xl mx-auto leading-relaxed italic">
          "Si tú mueres primero, yo te prometo escribir la historia de nuestro amor 
          con toda el alma llena de sentimiento..."
        </p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#biografia" className="text-[#d4af37] hover:text-[#f4e5c2] transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
}
