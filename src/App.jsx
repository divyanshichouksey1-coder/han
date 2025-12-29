import { useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Hero from './components/Hero';
import ManifestationGrid from './components/ManifestationGrid';
import HanGallery from './components/HanGallery';
import InteractiveMessage from './components/InteractiveMessage';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="relative min-h-screen">
      <FloatingHearts />
      
      <div className="relative z-10">
        <Hero />
        <ManifestationGrid />
        <HanGallery />
        <InteractiveMessage />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-gray-600">
        <p className="text-sm md:text-base italic">
          Made with ❤️ for someone special
        </p>
      </footer>
    </div>
  );
}

export default App;

