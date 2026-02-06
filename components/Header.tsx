'use client'

import { useState } from 'react'
import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50" data-header-style="dynamic">
      <div className="sqs-section">
        <div className="sqs-container">
          <div className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <ScrollAnimation delay={0} duration={0.6}>
              <Link
                href="/"
                className="text-3xl font-normal text-gray-900"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                Dr. Maya Reynolds
              </Link>
            </ScrollAnimation>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center space-x-8">
              {['about', 'services', 'FAQ', 'contact'].map((item, i) => (
                <ScrollAnimation key={item} delay={0.1 + i * 0.1} duration={0.6}>
                  <Link
                    href={`#${item}`}
                    className="text-gray-700 hover:text-gray-900 transition-colors"
                    style={{ fontFamily: 'var(--font-secondary)' }}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                </ScrollAnimation>
              ))}
            </nav>

            {/* HAMBURGER */}
            <button
              className="md:hidden relative z-[60] flex flex-col space-y-1.5 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`w-6 h-px bg-gray-900 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-6 h-px bg-gray-900 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-6 h-px bg-gray-900 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* FULLSCREEN MOBILE MENU OVERLAY */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          
          {/* BLURRED BACKGROUND */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-md"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* CENTERED MENU */}
          <nav className="relative z-50 flex h-full flex-col items-center justify-center space-y-8">
            {['About', 'Services', 'FAQ', 'Contact'].map((label) => (
              <Link
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl text-gray-900 hover:text-gray-700 transition-colors"
                style={{ fontFamily: 'var(--font-secondary)' }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
