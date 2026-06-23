"use client";

import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import Team from "../components/home/Team";
import Projects from "../components/home/Projects";
import ContactCTA from "../components/home/ContactCTA";
import Contact from "../components/home/Contact";
import Footer from "../components/common/Footer";

export default function Home() {
  const [showContact, setShowContact] = useState(false);

  const openContact = () => {
    setShowContact(true);

    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const closeContact = () => {
    setShowContact(false);
  };

  return (
    <main>
      <Navbar
        setShowContact={openContact}
        closeContact={closeContact}
      />

      <Hero setShowContact={openContact} />
      <About />
      <Services />
      <Team />
      <Projects />

      {!showContact ? (
        <ContactCTA setShowContact={openContact} />
      ) : (
        <Contact />
      )}

<Footer closeContact={closeContact} />
    </main>
  );
}