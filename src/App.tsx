import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home', isActive: true, id: 'nav-link-home' },
    { name: 'Studio', href: '#studio', isActive: false, id: 'nav-link-studio' },
    { name: 'About', href: '#about', isActive: false, id: 'nav-link-about' },
    { name: 'Journal', href: '#journal', isActive: false, id: 'nav-link-journal' },
    { name: 'Reach Us', href: '#reach-us', isActive: false, id: 'nav-link-reach-us' },
  ]

  const handleBeginJourney = () => {
    alert("Beginning your journey with Velorah...")
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-background">
      {/* Fullscreen Looping Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* Navigation Bar */}
      <header className="relative z-20 w-full">
        <nav className="flex flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
          {/* Logo */}
          <a
            href="#home"
            id="logo-brand"
            className="text-3xl tracking-tight text-foreground transition-opacity hover:opacity-90 select-none"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Velorah<sup className="text-xs ml-0.5">®</sup>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex flex-row items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={link.id}
                href={link.href}
                className={`text-sm transition-colors duration-200 ${
                  link.isActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <button
            type="button"
            id="nav-btn-begin"
            onClick={handleBeginJourney}
            className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-all duration-300 hidden md:block cursor-pointer select-none active:scale-[0.98]"
          >
            Begin Journey
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden text-foreground p-1 hover:opacity-80 transition-opacity z-30 cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Navigation Drawer / Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md animate-fade-in md:hidden">
            <div className="flex flex-col items-center gap-8 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`mobile-${link.id}`}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl transition-colors duration-200 ${
                    link.isActive
                      ? 'text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {link.name}
                </a>
              ))}
              
              <button
                type="button"
                id="mobile-nav-btn-begin"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  handleBeginJourney()
                }}
                className="liquid-glass rounded-full px-8 py-3.5 text-base text-foreground hover:scale-[1.03] transition-all duration-300 mt-4 cursor-pointer"
              >
                Begin Journey
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 pt-32 pb-40 md:py-[90px] max-w-7xl mx-auto w-full select-none">
        <h1
          className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-foreground animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em> rise{' '}
          <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          We're designing tools for deep thinkers, bold creators, and quiet rebels.
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        <button
          type="button"
          id="hero-btn-begin"
          onClick={handleBeginJourney}
          className="liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 hover:scale-[1.03] transition-all duration-300 cursor-pointer animate-fade-rise-delay-2 select-none active:scale-[0.98]"
        >
          Begin Journey
        </button>
      </section>

      {/* Footer / Spacer spacer to visually ground the design */}
      <footer className="relative z-10 w-full py-6 text-center text-xs text-muted-foreground/30 select-none">
        © {new Date().getFullYear()} Velorah. All rights reserved.
      </footer>
    </main>
  )
}

export default App
