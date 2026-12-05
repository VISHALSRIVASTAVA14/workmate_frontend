import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Marquee from "./Components/Marquee";
import About from "./Components/About";
import Services from "./Components/Services";
import Products from "./Components/Products";
import WhyWorkmate from "./Components/WhyWorkmate";
import Industries from "./Components/Industries";
import Process from "./Components/Process";
import Technologies from "./Components/Technologies";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Cursor from "./Components/Cursor";

import { useEffect } from "react";
import { initAnimations } from "./animations";

const App = () => {
  useEffect(() => {
    let cleanup;

    try {
      cleanup = initAnimations();
    } catch (error) {
      console.error("GSAP initialization error:", error);
    }

    return () => {
      if (cleanup) {
        cleanup();
      }
    };
  }, []);

  return (
    <>
      <Cursor />

      <Navbar />

      <main>
        <Hero />

        <Marquee />

        <About />

        <Services />

        <Products />

        <WhyWorkmate />

        <Industries />

        <Process />

        <Technologies />


        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;