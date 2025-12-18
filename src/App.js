import React from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Features from "./components/Features/Features";
import DualCards from "./components/DualCards/DualCards";
import Clients from "./components/Clients/Clients";
import Subscribe from "./components/Subscribe/Subscribe";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <Features />
      <DualCards />
      <Clients />
      <Subscribe />
      <Footer />
    </div>
  );
}

export default App;
