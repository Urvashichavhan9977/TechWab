import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Solutions from "./components/Solutions";
import Contact from "./components/Contact";
import About from "./pages/About";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Solutions />
      <Features />
      <Reviews />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;