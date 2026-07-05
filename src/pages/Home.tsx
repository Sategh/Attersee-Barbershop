import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Pricing from "../components/Pricing";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Gallery/>
      <Pricing />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;