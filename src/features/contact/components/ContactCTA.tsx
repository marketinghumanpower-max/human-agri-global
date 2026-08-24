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
    <section className="bg-[#214E2B] py-16 sm:py-20 px-6 sm:px-12 text-center relative overflow-hidden">
      {/* Subtle Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-serif font-bold text-white mb-3 leading-[1.12]"
          style={{ fontSize: 'clamp(32px, 3.8vw, 48px)' }}
        >
          Trao đổi nhu cầu hợp tác cùng Human Agri Global
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-emerald-100/80 text-base sm:text-lg mb-8 max-w-xl font-normal leading-relaxed"
        >
          Chúng tôi phản hồi các yêu cầu tư vấn B2B trong vòng 24 giờ làm việc.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          onClick={scrollToForm}
          className="inline-flex items-center space-x-2.5 bg-white text-[#214E2B] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-emerald-50 hover:-translate-y-0.5 transition-all duration-200 shadow-xl group cursor-pointer"
        >
          <span>Gửi yêu cầu tư vấn</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  )
}

