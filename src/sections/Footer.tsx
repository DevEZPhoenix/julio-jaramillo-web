import { Music, Heart, ExternalLink } from 'lucide-react';

const enlaces = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Biografía', href: '#biografia' },
  { label: 'Hitos', href: '#hitos' },
  { label: 'Familia', href: '#familia' },
  { label: 'Discografía', href: '#discografia' },
  { label: 'Música', href: '#musica' },
  { label: 'Videos', href: '#videos' }
];

const recursos = [
  { label: 'Museo Julio Jaramillo', href: '#' },
  { label: 'Fundación JJ', href: '#' },
  { label: 'Discografía Completa', href: '#' },
  { label: 'Galería de Fotos', href: '#' }
];

export default function Footer() {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#333]">
      <div className="max-w-6xl mx-auto px-4 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Music className="w-8 h-8 text-[#d4af37]" />
              <div>
                <h3 className="text-xl font-bold gold-text">Julio Jaramillo</h3>
                <p className="text-[#d4af37] text-sm">El Ruiseñor de América</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              Homenaje al más grande cantante ecuatoriano de todos los tiempos.
              Su voz y su legado perduran en la memoria de toda América Latina.
            </p>

            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-[#d4af37]" />
              <span>para el mundo - Por Leonardo</span>
            </div>
          </div>


          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navegación</h4>
            <ul className="space-y-3">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    onClick={(e) => handleNavClick(e, enlace.href)}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors"
                  >
                    {enlace.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-6">Recursos</h4>

            <ul className="space-y-3">
              {recursos.map((recurso, index) => (
                <li key={index}>
                  <a
                    href={recurso.href}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors flex items-center gap-2"
                  >
                    {recurso.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Quote */}
            <div className="mt-8 p-4 bg-[#141414] border border-[#333] rounded-xl">
              <p className="text-[#d4af37] italic text-sm mb-2">
                "Si tú mueres primero, yo te prometo escribir la historia de nuestro amor..."
              </p>
              <p className="text-gray-500 text-xs">— Nuestro Juramento</p>
            </div>
          </div>

        </div>


        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#333] relative">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-sm text-center md:text-left">
              1935 - 1978 | Su legado musical continúa vivo
            </p>

            <p className="text-gray-600 text-sm">
              Día de la Música Nacional Ecuador: 1 de octubre
            </p>

          </div>

          {/* Copyright centrado */}
          <p className="absolute left-1/2 -translate-x-1/2 text-gray-600 text-xs">
            © {new Date().getFullYear()} Leonardo. Todos los derechos reservados.
          </p>

        </div>

      </div>
    </footer>
  );
}