import { useEffect } from "react";

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Biografia from './sections/Biografia';
import Hitos from './sections/Hitos';
import Familia from './sections/Familia';
import Discografia from './sections/Discografia';
import Musica from './sections/Musica';
import Videos from './sections/Videos';
import Footer from './sections/Footer';

function App() {

  useEffect(() => {
    var _mtm = (window as any)._mtm = (window as any)._mtm || [];
    _mtm.push({ 'mtm.startTime': new Date().getTime(), event: 'mtm.Start' });

    var d = document;
    var g = d.createElement('script');
    var s = d.getElementsByTagName('script')[0];

    g.async = true;
    g.src = "https://cdn.matomo.cloud/juliojaramillouk.matomo.cloud/container_GhbvjDdy.js";

    s.parentNode?.insertBefore(g, s);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      <main>
        <Hero />
        <Biografia />
        <Hitos />
        <Familia />
        <Discografia />
        <Musica />
        <Videos />
      </main>
      <Footer />
    </div>
  );
}

export default App;