import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import FloatingImage from "./components/Story";

const App = () => {
  return (
    <main className="relative min-h-screen w-screen ovewrflow-x-hidden">
       <NavBar />
      <Hero />
      <About />
      <Features />
      <FloatingImage/>
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
