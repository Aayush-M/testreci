import Hero from './components/Hero';
import RecipeInput from './components/RecipeInput';
import Features from './components/Features';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <RecipeInput />
      <Features />
      <About />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
