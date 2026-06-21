import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#111111] text-white">
      <Header />
      <main>
        <Hero />
        <Menu />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
