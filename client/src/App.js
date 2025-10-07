import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
// import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Store from "./components/Store";
import Footer from "./components/Footer";
import "./App.css";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Recruitment from "./components/Recruitment";
// import Projects from "./components/Projects";
import RajaraniMichiganDetail from "./components/RajaraniMichiganDetail";
import ConfirmSlotDetail from "./components/ConfirmSlotDetail";
import SwamyTravelsDetail from "./components/SamyTravelsDetail";
import ResetPassword from "./components/ResetPassword";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <div id="services">
                <Services />
              </div>
              {/* <div id="projects">
              <Projects />
            </div> */}
              <div id="about">
                <About />
              </div>
              <div id="recruitment">
                <Recruitment />
              </div>
              {/* <div id="testimonials">
                <Testimonials />
              </div> */}
              <div id="privacy">
                <PrivacyPolicy />
              </div>
              <div id="contact">
                <Contact />
              </div>
              <Store />
              <Footer />
            </>
          }
        />
        <Route
          path="/projects/rajarani-michigan"
          element={<RajaraniMichiganDetail />}
        />
        <Route path="/projects/confirm-slot" element={<ConfirmSlotDetail />} />
        <Route path="/swamy-travels" element={<SwamyTravelsDetail />} />
        <Route
          path="/reset-password/:userId/:token"
          element={<ResetPassword />}
        />
      </Routes>
    </Router>
  );
}

export default App;
