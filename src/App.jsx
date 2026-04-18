import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import DayTimeline from './components/DayTimeline';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQs from './components/FAQs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Butterfly from './components/Butterfly';

function App() {
  return (
    <div className="font-inter relative">
      {/* Signature butterfly — flies autonomously */}
      <Butterfly />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <DayTimeline />
        <Gallery />
        <Testimonials />
        <FAQs />
        <Contact />
      </main>
      
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
