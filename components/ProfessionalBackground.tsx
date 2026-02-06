'use client'

import { useState } from 'react'
import ScrollAnimation from './ScrollAnimation'

interface AccordionItem {
  title: string
  content: string
}

const items: AccordionItem[] = [
  {
    title: 'Education',
    content: 'I hold a Doctor of Psychology (PsyD) degree and am licensed as a Clinical Psychologist. My doctoral training focused on evidence-based therapeutic approaches, trauma-informed care, and the integration of mind-body techniques in clinical practice.',
  },
  {
    title: 'Certifications',
    content: 'I am certified in Eye Movement Desensitization and Reprocessing (EMDR) for trauma treatment. I also have advanced training in Cognitive Behavioral Therapy (CBT), mindfulness-based interventions, and somatic experiencing techniques for anxiety and stress disorders.',
  },
  {
    title: 'Experience',
    content: 'I have extensive experience working with adults struggling with anxiety, trauma, and professional burnout. My practice focuses on high-achieving professionals, entrepreneurs, and creatives who feel overwhelmed despite external success. I specialize in helping clients navigate the intersection of personal wellbeing and professional demands.',
  },
]

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      className="py-20 sqs-section"
      style={{ backgroundColor: '#e3ddd4' }}
    >
      <div className="sqs-container" style={{ maxWidth: 900 }}>
        <ScrollAnimation delay={0.2} duration={0.8}>
          <h3 className="text-center text-2xl md:text-3xl font-light mb-12" style={{ textAlign: 'center', whiteSpace: 'pre-wrap' }}>
            My Professional Background
          </h3>
        </ScrollAnimation>

        <div className="border-t border-gray-300">
          {items.map((item, index) => (
            <div key={index}>
              <button
                className="w-full flex items-center py-4 text-left border-b border-gray-300 hover:bg-gray-50 transition-colors"
                onClick={() => toggleItem(index)}
                aria-expanded={openIndex === index}
              >
                {/* ICON ON LEFT */}
                <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center mr-4">
                  <div className="relative w-4 h-4">
                    {/* Horizontal minus line */}
                    <span
                      className={`absolute top-1/2 left-0 w-full h-px bg-gray-900 transition-transform ${
                        openIndex === index ? '' : ''
                      }`}
                    ></span>
                    {/* Horizontal plus line */}
                    <span
                      className={`absolute top-1/2 left-0 w-full h-px bg-gray-900 transition-transform ${
                        openIndex === index ? 'rotate-0' : 'rotate-90'
                      } md:rotate-0`} // Keep horizontal on larger screens too
                    ></span>
                  </div>
                </div>

                <span className="text-lg font-medium">{item.title}</span>
              </button>
              {openIndex === index && (
                <div className="py-4 px-0">
                  <p className="text-gray-700">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
