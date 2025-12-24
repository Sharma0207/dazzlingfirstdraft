import React from "react";
import "./App.css";
import Hero from "./components/common/Hero";
import Afterhero from "./components/common/Afterhero";
import Mission from "./components/common/Mission";
import Process from "./components/common/Process";
import Faq from "./components/common/Faq";
import Footer from "./components/common/Footer";
import Awards from "./components/common/Awards";
import Curve from "./components/common/Curve";
import Team from "./components/common/Team";
import Testimonial from "./components/common/Testimonial";

function App() {
  return (
    <div className="App">
      <Hero />
      <Afterhero />
      <Mission />
      <Curve />
      <Awards />
      <Team />
      <Testimonial />
      <Process />
      <Faq />
      <Footer />
    </div>
  );
}

export default App;
