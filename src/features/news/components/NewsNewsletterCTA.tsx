import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react'

export const NewsNewsletterCTA: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim() && email.includes('@')) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#17251C] via-[#1b2e22] to-[#0f1a13] p-8 md:p-14 text-white border border-emerald-800/40 shadow-2xl"
      >
        {/* Background glow graphics */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-2">
            <Mail className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
            Đăng Ký Nhận Bản Tin <span className="text-emerald-400">Thị Trường Nông Sản</span>
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/80 max-w-xl mx-auto leading-relaxed">
            Nhận báo cáo biến động giá cả, xu hướng nông sản B2B quốc tế và quy định xuất nhập khẩu mới nhất trực tiếp qua Email hàng tuần.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 bg-emerald-900/60 border border-emerald-500/40 rounded-2xl flex items-center justify-center gap-3 text-emerald-300 font-bold max-w-md mx-auto"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Cảm ơn bạn đã đăng ký! Bản tin sẽ gửi sớm nhất.</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập email doanh nghiệp của bạn..."
                className="flex-grow px-5 py-3.5 bg-emerald-950/80 border border-emerald-700/50 rounded-2xl text-sm text-white placeholder-emerald-300/40 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 backdrop-blur-md"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-[#2E7D32] hover:bg-[#256629] text-white font-black text-sm rounded-2xl shadow-lg shadow-emerald-900/40 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Đăng ký ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-xs text-emerald-400/60 font-medium pt-2">
            Cam kết bảo mật thông tin. Bạn có thể hủy đăng ký bất kỳ lúc nào.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
