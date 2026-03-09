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
