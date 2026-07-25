'use client';

import { Background } from '@/components/Background';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { About } from '@/components/About';
import { Roadmap } from '@/components/Roadmap';
import { FAQ } from '@/components/FAQ';
import { JoinCTA } from '@/components/JoinCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-white selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden">
      {/* Interactive Background Canvas */}
      <Background />

      {/* Sticky Glass Navigation Bar */}
      <Navbar />

      {/* Hero Section with 8-Scene Animation Timeline */}
      <Hero />

      {/* Key Stats and Impact Metrics */}
      <Stats />

      {/* Mission & Engineering Incubator Overview */}
      <About />

      {/* Timeline Roadmap to Launch */}
      <Roadmap />

      {/* FAQ Accordion */}
      <FAQ />

      {/* Member Registration CTA Form */}
      <JoinCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}
