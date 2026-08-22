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
    <section className="mb-14" aria-label="Đăng ký nhận bản tin nông sản">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[28px] border border-emerald-900/40"
        style={{
          background: 'linear-gradient(120deg, #193221 0%, #062A1C 100%)',
          padding: 'clamp(36px, 5vw, 56px) clamp(24px, 6vw, 64px)',
        }}
      >
        {/* Subtle ambient glows */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-52 h-52 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Icon badge */}
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 mb-5">
            <Mail className="w-5 h-5" />
          </div>

          {/* Heading */}
          <h2
            className="font-black text-white leading-[1.08] tracking-[-0.03em] mb-4"
            style={{ fontSize: 'clamp(28px, 3.8vw, 48px)' }}
          >
            Đăng Ký Nhận Bản Tin{' '}
            <span className="text-emerald-400">Thị Trường Nông Sản</span>
          </h2>

          {/* Description */}
          <p
            className="mx-auto mb-7 leading-[1.65]"
            style={{
              maxWidth: '760px',
              fontSize: '17px',
              color: 'rgba(255,255,255,.68)',
            }}
          >
            Nhận báo cáo biến động giá cả, xu hướng nông sản B2B quốc tế và quy định
            xuất nhập khẩu mới nhất trực tiếp qua Email hàng tuần.
          </p>

          {/* Form or Success */}
          {subscribed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 bg-emerald-900/50 border border-emerald-500/30 rounded-[14px] flex items-center justify-center gap-3 text-emerald-300 font-bold max-w-md mx-auto"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Cảm ơn bạn đã đăng ký! Bản tin sẽ gửi sớm nhất.</span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-grow">
                <label htmlFor="newsletter-email" className="sr-only">
                  Địa chỉ email doanh nghiệp
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email doanh nghiệp của bạn..."
                  className="w-full sm:w-auto focus:outline-none transition-all duration-200"
                  style={{
                    height: '52px',
                    background: 'rgba(255,255,255,.06)',
                    border: '1px solid rgba(255,255,255,.16)',
                    borderRadius: '14px',
                    color: '#FFFFFF',
                    padding: '0 18px',
                    fontSize: '14px',
                    width: '100%',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(51,205,137,.55)'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(51,205,137,.08)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,.16)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>
              <button
                type="submit"
                className="bg-[#2D873A] hover:bg-[#256629] text-white font-bold text-[14px] flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 active:scale-95 sm:w-auto w-full"
                style={{
                  height: '52px',
                  padding: '0 28px',
                  borderRadius: '14px',
                }}
              >
                <span>Đăng ký ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Fine print */}
          <p className="text-[12px] mt-4" style={{ color: 'rgba(52,211,153,.5)' }}>
            Cam kết bảo mật thông tin. Bạn có thể hủy đăng ký bất kỳ lúc nào.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
