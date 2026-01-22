import Header from './components/Header';
import Hero from './components/Hero';
// Partners removed
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      {/* <Partners /> removed */}
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
