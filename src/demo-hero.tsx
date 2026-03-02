import { HeroLanding } from "@/components/ui/hero-1";
import type { HeroLandingProps } from "@/components/ui/hero-1";

export default function DemoHero() {
  // Tinkbee customization
  const heroProps: HeroLandingProps = {
    // Logo and branding
    logo: {
      src: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
      alt: "Tinkbee Logo",
      companyName: "Tinkbee"
    },
    // Navigation
    navigation: [
      { name: 'Features', href: '#features' },
      { name: 'Challenges', href: '#challenges' },
      { name: 'Community', href: '#community' },
      { name: 'About', href: '#about' },
    ],
    loginText: "Sign In",
    loginHref: "/login",
    // Hero content
    title: "Something is Building.",
    description: "Not another course. Not another community. A shift in how students create.",
    // Announcement banner
    announcementBanner: {
      text: "🚀 Launching March 7, 2026",
      linkText: "Join the waitlist",
      linkHref: "#signup"
    },
    // Call to action buttons
    callToActions: [
      { text: "Request Early Access", href: "#signup", variant: "primary" },
      { text: "Learn More", href: "#about", variant: "secondary" }
    ],
    // Styling options
    titleSize: "large",
    gradientColors: {
      from: "oklch(0.7 0.15 60)",  // Yellow
      to: "oklch(0.6 0.2 240)"     // Blue
    },
    // Additional customization
    className: "min-h-screen"
  }

  return (
    <div>
      <HeroLanding {...heroProps} />
    </div>
  )
}
