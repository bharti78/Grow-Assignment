'use client'

import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function CTASection() {
  return (
    <section
      id="contact"
      className="py-24 sqs-section text-white"
      style={{ backgroundColor: '#7a7634' }}
    >
      <div className="sqs-container text-center" style={{ maxWidth: 800 }}>
        <ScrollAnimation delay={0.2} duration={0.8}>
          <h3 className="text-2xl md:text-3xl font-light mb-6" style={{ textAlign: 'center', whiteSpace: 'pre-wrap' }}>
            Get started today.
          </h3>
          <p className="text-lg mb-8 text-gray-300" style={{ whiteSpace: 'pre-wrap' }}>
            Ready to take the first step towards a happier, healthier you? <br />Contact us to book your first session. I look forward to starting this therapeutic journey with you.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 border-2 border-white text-white font-medium transition-all duration-300 hover:bg-white hover:text-gray-900"
          >
            Get in touch
          </Link>
        </ScrollAnimation>
      </div>
    </section>
  )
}
