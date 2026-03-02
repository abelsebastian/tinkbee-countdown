import { useState } from 'react';
import { HeroLanding } from './components/ui/hero-1';
import Tension from './components/Tension';
import Identity from './components/Identity';
import Mystery from './components/Mystery';
import Testimonials from './components/Testimonials';
import Final from './components/Final';
import SignupModal from './components/SignupModal';
import FooterSection from './components/FooterSection';
import './App.css';
import './mobile-fixes.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">
      {/* New Hero with Countdown Clock */}
      <HeroLanding
        logo={{
          src: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
          alt: "Tinkbee Logo",
          companyName: "Tinkbee"
        }}
        navigation={[
          { name: 'Vision', href: '#vision' },
          { name: 'Builders', href: '#builders' },
          { name: 'Features', href: '#features' },
          { name: 'Community', href: '#community' },
        ]}
        loginText="Sign In"
        loginHref="/login"
        title="Something is Building."
        description="A shift in how students create."
        announcementBanner={{
          text: "🚀 Launching March 7, 2026",
          linkText: "Join waitlist",
          linkHref: "#join"
        }}
        showCountdown={true}
        countdownDate="2026-03-07T00:00:00+05:30"
        countdownTimezone="Asia/Kolkata"
        callToActions={[
          { text: "Join Early Builders", href: "#join", variant: "primary" },
          { text: "Learn More", href: "#vision", variant: "secondary" }
        ]}
        titleSize="large"
        gradientColors={{
          from: "oklch(0.7 0.15 60)",  // Yellow
          to: "oklch(0.6 0.2 240)"     // Blue
        }}
        onOpenModal={() => setIsModalOpen(true)}
      />
      
      {/* Existing sections */}
      <Tension />
      <Identity />
      <Mystery />
      <Testimonials />
      <Final onOpenModal={() => setIsModalOpen(true)} />
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Footer */}
      <FooterSection />
    </div>
  );
}

export default App;
