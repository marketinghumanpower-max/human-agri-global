import { motion } from 'framer-motion'
import { Mail, PhoneCall, ArrowUpRight } from 'lucide-react'

export const ContactHero = () => {
  return (
    <header className="relative w-full min-h-[500px] flex flex-col justify-center py-20 overflow-hidden bg-[#061A10]">
      {/* Background Image with Directional Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,26,16,0.88) 0%, rgba(6,26,16,0.76) 50%, rgba(6,26,16,0.56) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 px-4 sm:px-8 md:px-16 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between">
        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-white w-full lg:w-7/12"
        >
          <span className="inline-block text-[13px] font-bold text-[#C49A35] uppercase tracking-[0.12em] mb-3">
            LIÊN HỆ HỢP TÁC
          </span>
          <h1
            className="font-serif font-bold text-white tracking-[-0.035em] leading-[1.08] mb-5"
            style={{ fontSize: 'clamp(38px, 4.2vw, 56px)' }}
          >
            Kết nối để cùng phát triển chuỗi giá trị nông sản bền vững
          </h1>
          <p className="text-base sm:text-[18px] text-white/70 max-w-xl font-normal leading-[1.7]">
            Human Agri Global luôn sẵn sàng lắng nghe và hỗ trợ đối tác, khách hàng trong nhu cầu hợp tác và phát triển thị trường toàn cầu.
          </p>
        </motion.div>

        {/* Quick Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full lg:w-4/12 flex flex-col space-y-3.5"
        >
          <a
            href="mailto:contact@agriglobal.vn"
            className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 min-h-[92px] p-4 sm:p-5 bg-white/[0.055] backdrop-blur-md border border-white/10 rounded-[18px] hover:bg-white/[0.09] hover:border-white/20 transition-all duration-200"
          >
            <div className="w-[48px] h-[48px] rounded-[13px] bg-[#23833A]/22 border border-[#59D67F]/22 flex items-center justify-center text-[#79D993]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-emerald-200/60 font-bold uppercase tracking-wider">Email chúng tôi</p>
              <p className="text-white text-sm sm:text-base font-semibold mt-0.5">contact@agriglobal.vn</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#79D993] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          <a
            href="tel:+8419006868"
            className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 min-h-[92px] p-4 sm:p-5 bg-white/[0.055] backdrop-blur-md border border-white/10 rounded-[18px] hover:bg-white/[0.09] hover:border-white/20 transition-all duration-200"
          >
            <div className="w-[48px] h-[48px] rounded-[13px] bg-[#23833A]/22 border border-[#59D67F]/22 flex items-center justify-center text-[#79D993]">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-emerald-200/60 font-bold uppercase tracking-wider">Hotline tư vấn</p>
              <p className="text-white text-sm sm:text-base font-semibold mt-0.5">+84 1900 6868</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#79D993] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </motion.div>
      </div>
    </header>
  )
}

