import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingBar from './components/FloatingBar';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Process />
      <Contact />
      <Footer />
      <FloatingBar />
    </div>
  );
}
