import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const ContactCTA = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('contact-main-section')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="bg-[#1B3D1E] py-20 sm:py-28 px-6 sm:px-12 text-center relative overflow-hidden">
      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 50%)` 
        }} 
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 leading-tight"
        >
          Bạn cần tư vấn về sản phẩm hoặc thị trường?
        </motion.h2>

        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onClick={scrollToForm}
          className="inline-flex items-center space-x-3 bg-white text-[#1B3D1E] px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase hover:bg-emerald-50 hover:scale-105 transition-all duration-300 shadow-2xl group cursor-pointer"
        >
          <span>LIÊN HỆ TƯ VẤN NGAY</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  )
}
