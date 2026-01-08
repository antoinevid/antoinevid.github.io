import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { NeedsForm } from './components/NeedsForm';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <NeedsForm />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
