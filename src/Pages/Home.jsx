import Footer from "../Components/Layout/Footer";
import Navbar from "../Components/Layout/Navbar";
import About from "../Components/Ui/About";
import Contact from "../Components/Ui/Contact";
import Hero from "../Components/Ui/Hero";
import Projects from "../Components/Ui/Projects";
import Skills from "../Components/Ui/Skills";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
