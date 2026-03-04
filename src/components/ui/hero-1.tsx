import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Menu, X } from 'lucide-react'
import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown'
import '@leenguyen/react-flip-clock-countdown/dist/index.css'
import { Canvas } from '@react-three/fiber'
import { Bees } from './Bees'

interface NavigationItem {
  name: string
  href: string
}

interface AnnouncementBanner {
  text: string
  linkText: string
  linkHref: string
}

interface CallToAction {
  text: string
  href: string
  variant: 'primary' | 'secondary'
}

interface HeroLandingProps {
  // Logo and branding
  logo?: {
    src: string
    alt: string
    companyName: string
  }
  // Navigation
  navigation?: NavigationItem[]
  loginText?: string
  loginHref?: string
  // Hero content
  title: string
  description: string
  announcementBanner?: AnnouncementBanner
  callToActions?: CallToAction[]
  // Countdown
  showCountdown?: boolean
  countdownDate?: string
  countdownTimezone?: string
  // Styling options
  titleSize?: 'small' | 'medium' | 'large'
  gradientColors?: {
    from: string
    to: string
  }
  // Additional customization
  className?: string
  // Modal callback
  onOpenModal?: () => void
}

const defaultProps: Partial<HeroLandingProps> = {
  logo: {
    src: "https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600",
    alt: "Company Logo",
    companyName: "Your Company"
  },
  navigation: [
    { name: 'Product', href: '#' },
    { name: 'Features', href: '#' },
    { name: 'Marketplace', href: '#' },
    { name: 'Company', href: '#' },
  ],
  loginText: "Log in",
  loginHref: "#",
  showCountdown: false,
  countdownDate: "2026-03-07T00:00:00+05:30",
  countdownTimezone: "Asia/Kolkata",
  titleSize: "large",
  gradientColors: {
    from: "oklch(0.646 0.222 41.116)",
    to: "oklch(0.488 0.243 264.376)"
  },
  callToActions: [
    { text: "Get started", href: "#", variant: "primary" },
    { text: "Learn more", href: "#", variant: "secondary" }
  ]
}

export function HeroLanding(props: HeroLandingProps) {
  const {
    logo,
    navigation,
    loginText,
    loginHref,
    title,
    description,
    announcementBanner,
    callToActions,
    showCountdown,
    countdownDate,
    titleSize,
    gradientColors,
    className,
    onOpenModal
  } = { ...defaultProps, ...props }

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const getTitleSizeClasses = () => {
    switch (titleSize) {
      case 'small':
        return 'text-2xl sm:text-3xl md:text-5xl'
      case 'medium':
        return 'text-2xl sm:text-4xl md:text-6xl'
      case 'large':
      default:
        return 'text-3xl sm:text-5xl md:text-7xl'
    }
  }

  const renderCallToAction = (cta: CallToAction, index: number) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (cta.href === '#join' && onOpenModal) {
        e.preventDefault()
        onOpenModal()
      }
    }

    if (cta.variant === 'primary') {
      return (
        <a
          key={index}
          href={cta.href}
          onClick={handleClick}
          className="rounded-lg bg-primary px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring transition-colors cursor-pointer"
        >
          {cta.text}
        </a>
      )
    } else {
      return (
        <a
          key={index}
          href={cta.href}
          onClick={handleClick}
          className="text-xs sm:text-sm/6 font-semibold text-foreground hover:text-muted-foreground transition-colors cursor-pointer"
        >
          {cta.text} <span aria-hidden="true">→</span>
        </a>
      )
    }
  }

  return (
    <div className={`min-h-screen w-screen overflow-x-hidden relative ${className || ''}`}>
      {/* Top gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            background: `linear-gradient(to top right, ${gradientColors?.from}, ${gradientColors?.to})`
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>

      {/* Bottom gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            background: `linear-gradient(to top right, ${gradientColors?.from}, ${gradientColors?.to})`
          }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>

      <header className="absolute inset-x-0 top-0 z-50">
        <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8 backdrop-blur-sm bg-black/20 border-b border-white/10">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2 group">
              <span className="sr-only">{logo?.companyName}</span>
              <span className="text-xl font-bold text-[#FACC15]">
                {logo?.companyName}
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-lg p-2.5 text-gray-300 hover:text-[#FACC15] hover:bg-white/5 transition-all"
            >
              <span className="sr-only">Open main menu</span>
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>

          {/* Desktop Navigation */}
          {navigation && navigation.length > 0 && (
            <div className="hidden lg:flex lg:gap-x-2">
              {navigation.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="px-4 py-2 text-sm font-semibold text-gray-200 hover:text-[#FACC15] hover:bg-white/5 rounded-lg transition-all"
                >
                  {item.name}
                </a>
              ))}
            </div>
          )}

          {/* Login Button */}
          {loginText && loginHref && (
            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              <a 
                href={loginHref} 
                className="px-5 py-2.5 text-sm font-semibold bg-[#FACC15] text-black rounded-lg hover:bg-[#fbbf24] transition-all"
              >
                {loginText}
              </a>
            </div>
          )}
        </nav>

        {/* Mobile Menu */}
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <DialogContent className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#0a0a0a]/98 backdrop-blur-xl px-6 py-6 sm:max-w-sm border-l border-white/10 lg:hidden">
            <div className="flex items-center justify-between mb-8">
              <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
                <span className="sr-only">{logo?.companyName}</span>
                <span className="text-xl font-bold text-[#FACC15]">
                  {logo?.companyName}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-lg p-2.5 text-gray-300 hover:text-[#FACC15] hover:bg-white/5 transition-all"
              >
                <span className="sr-only">Close menu</span>
                <X aria-hidden="true" className="size-6" />
              </button>
            </div>

            <div className="flow-root">
              <div className="space-y-2">
                {navigation && navigation.length > 0 && (
                  <div className="space-y-2 pb-6 border-b border-white/10">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block rounded-lg px-4 py-3 text-base font-semibold text-gray-200 hover:text-[#FACC15] hover:bg-white/5 transition-all"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
                {loginText && loginHref && (
                  <div className="pt-6">
                    <a
                      href={loginHref}
                      className="block text-center rounded-lg px-4 py-3 text-base font-semibold bg-[#FACC15] text-black hover:bg-[#fbbf24] transition-all"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {loginText}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <div className="relative isolate px-6 pt-4 overflow-hidden min-h-screen flex flex-col justify-center">        
        <div className="mx-auto max-w-4xl pt-20 sm:pt-25">
          {/* Announcement banner */}
          {announcementBanner && (
            <div className="hidden sm:mb-2 sm:flex sm:justify-center">
              <div className="relative rounded-full px-2 py-1 text-xs sm:px-3 sm:text-sm/6 text-muted-foreground ring-1 ring-border hover:ring-ring transition-all">
                {announcementBanner.text}{' '}
                <a 
                  href={announcementBanner.linkHref} 
                  onClick={(e) => {
                    if (announcementBanner.linkHref === '#join' && onOpenModal) {
                      e.preventDefault()
                      onOpenModal()
                    }
                  }}
                  className="font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true" className="absolute inset-0" />
                  {announcementBanner.linkText} <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          )}
          <div className="text-center relative">
            {/* 3D Bees Canvas - positioned over the text */}
            <div className="absolute inset-0 z-20 pointer-events-none" style={{ height: '800px' }}>
              <Canvas
                camera={{ position: [0, 0, 8], fov: 70 }}
                style={{ width: '100%', height: '100%' }}
              >
                <ambientLight intensity={1.2} />
                <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
                <pointLight position={[10, 10, 10]} intensity={1} color="#fff8dc" />
                <hemisphereLight args={['#ffffff', '#444444', 1]} />
                <Bees />
              </Canvas>
            </div>
            <h1 className={`${getTitleSizeClasses()} font-semibold tracking-tight text-balance text-foreground relative z-10`}>
              {title}
            </h1>
            <p className="mt-6 sm:mt-8 text-base sm:text-lg font-medium text-pretty text-muted-foreground sm:text-xl/8">
              {description}
            </p>
            
            {/* Countdown Clock */}
            {showCountdown && countdownDate && (
              <div className="countdown-wrapper mt-8 flex justify-center">
                <FlipClockCountdown
                  to={new Date(countdownDate)}
                  labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
                  labelStyle={{
                    fontSize: 10,
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    color: '#FACC15',
                  }}
                  digitBlockStyle={{
                    width: 40,
                    height: 60,
                    fontSize: 30,
                    background: '#1a1a1a',
                    color: '#ffffff',
                  }}
                  dividerStyle={{ color: '#FACC15', height: 1 }}
                  separatorStyle={{ color: '#FACC15', size: '6px' }}
                  duration={0.5}
                />
              </div>
            )}

            {/* Call to action buttons */}
            {callToActions && callToActions.length > 0 && (
              <div className="mt-8 sm:mt-10 flex items-center justify-center gap-x-4 sm:gap-x-6">
                {callToActions.map((cta, index) => renderCallToAction(cta, index))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Export types for consumers
export type { HeroLandingProps, NavigationItem, AnnouncementBanner, CallToAction }
