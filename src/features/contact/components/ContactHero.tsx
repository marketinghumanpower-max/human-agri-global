import { motion } from 'framer-motion'
import { Mail, PhoneCall, ArrowRight } from 'lucide-react'

export const ContactHero = () => {
  return (
    <header className="relative w-full min-h-[560px] lg:h-[600px] flex flex-col justify-end pb-16 lg:pb-24 pt-28 overflow-hidden bg-[#1A1C19]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-40 mix-blend-luminosity scale-105 transform transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5nINbAeyFRSsdpsG1qYaYKJeHr8wsWSG9AD0QTclVk7MDBUBI_aSajM5U2g5Rqoe--XYQBeoi4eslFvpU9OfJMDJDlY5lbd0QaY3eaai6OcA-_9nsVeyOntLp2-EEGVu6ayuJ9AZamvTWhFNXuAMBoH68i5JUiv4pm6xZCJsTkJoKM-OiPtj3sGPPOGn0L-JuAuFTGjOOU3SnCksI0bpYwzWovzQ5tZrH0yXF2jeuUfqZDxplS9CN')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C19] via-[#1A1C19]/60 to-transparent" />
      </div>

      <div className="relative z-10 px-4 sm:px-8 md:px-16 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 items-start lg:items-end justify-between">
        {/* Left Column Text */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white w-full lg:w-7/12"
        >
          <span className="inline-block text-xs font-bold text-[#B8860B] uppercase tracking-[0.2em] mb-4 bg-[#B8860B]/10 px-3 py-1 rounded-full border border-[#B8860B]/20">
            Liên hệ hợp tác
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Kết nối để cùng phát triển chuỗi giá trị nông sản bền vững
          </h1>
          <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl font-normal leading-relaxed">
            Human Agri Global luôn sẵn sàng lắng nghe và hỗ trợ đối tác, khách hàng trong nhu cầu hợp tác và phát triển thị trường toàn cầu.
          </p>
        </motion.div>

        {/* Quick Contact Shortcuts */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-4/12 flex flex-col space-y-4"
        >
          <a 
            href="mailto:contact@agriglobal.vn" 
            className="group flex items-center justify-between p-5 sm:p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-[#2e7d32]/40 flex items-center justify-center border border-[#88d982]/30 text-[#88d982]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-emerald-200/70 font-medium uppercase tracking-wider">Email chúng tôi</p>
                <p className="text-white text-base font-semibold">contact@agriglobal.vn</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition-transform" />
          </a>

          <a 
            href="tel:+8419006868" 
            className="group flex items-center justify-between p-5 sm:p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-[#2e7d32]/40 flex items-center justify-center border border-[#88d982]/30 text-[#88d982]">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-emerald-200/70 font-medium uppercase tracking-wider">Hotline tư vấn</p>
                <p className="text-white text-base font-semibold">+84 1900 6868</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </header>
  )
}
