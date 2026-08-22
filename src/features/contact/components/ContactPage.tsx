import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ContactHero } from './ContactHero'
import { ContactForm } from './ContactForm'
import { ContactInfo } from './ContactInfo'
import { ContactMap } from './ContactMap'
import { ContactCTA } from './ContactCTA'

export const ContactPage = () => {
  useEffect(() => {
    document.title = 'Liên hệ - Human Agri Global'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-gray-900 font-sans antialiased overflow-x-hidden">
      {/* 1. Hero Section */}
      <ContactHero />

      {/* 2. Main Content Section (Form & Info) */}
      <main id="contact-main-section" className="py-16 sm:py-24 px-4 sm:px-8 md:px-16 bg-[#f9f9f9] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Form Column (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>

          {/* Contact Info Column (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 sticky top-28"
          >
            <ContactInfo />
          </motion.div>
        </div>
      </main>

      {/* 3. Map Section */}
      <ContactMap />

      {/* 4. Pre-footer CTA */}
      <ContactCTA />
    </div>
  )
}
