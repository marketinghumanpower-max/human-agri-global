import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Send, X, CheckCircle } from 'lucide-react'

export const MarketContactCTA: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    targetMarket: 'Asia',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setIsModalOpen(false)
      setFormData({ name: '', company: '', email: '', targetMarket: 'Asia', message: '' })
    }, 2500)
  }

  return (
    <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 text-center bg-white relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto p-10 md:p-14 rounded-[32px] bg-gradient-to-b from-[#f4f8f3] to-slate-50 border border-emerald-100 shadow-xl"
      >
        <span className="text-xs font-black uppercase tracking-widest text-emerald-700 block mb-3">
          Cơ Hội Hợp Tác Xuất Khẩu B2B
        </span>

        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Kết nối cùng Human Agri Global
        </h3>

        <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
          Kết nối cùng Human Agri Global tại thị trường phù hợp. Trao đổi cùng chúng tôi về nhu cầu sản phẩm, nguồn cung và cơ hội hợp tác xuất khẩu chính ngạch.
        </p>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2E7D32] hover:bg-[#17251C] text-white font-extrabold text-base rounded-2xl transition-all duration-300 shadow-lg shadow-emerald-700/25 group"
        >
          <span>Liên hệ hợp tác xuất khẩu</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* B2B Partnership Quote Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative border border-gray-100 text-left"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-gray-200 text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-gray-900 mb-2">Gửi thông tin thành công!</h4>
                  <p className="text-sm text-gray-600">Đội ngũ phát triển thị trường của chúng tôi sẽ phản hồi quý khách trong 24h làm việc.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-700 block mb-1">
                      Đăng Ký Tư Vấn Xuất Khẩu
                    </span>
                    <h4 className="text-2xl font-extrabold text-gray-900">Liên hệ phòng Thương mại Quốc tế</h4>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Họ và tên của bạn</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Tên công ty / Tập đoàn</label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Global Trade LLC"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Email doanh nghiệp</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="buyer@globaltrade.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Thị trường mục tiêu</label>
                    <select
                      value={formData.targetMarket}
                      onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium"
                    >
                      <option value="Asia">Châu Á (Nhật Bản, Hàn Quốc, Đông Nam Á)</option>
                      <option value="Europe">Châu Âu (Đức, Hà Lan, Pháp)</option>
                      <option value="North America">Bắc Mỹ (Mỹ, Canada)</option>
                      <option value="Middle East">Trung Đông (UAE, Qatar)</option>
                      <option value="Other">Khu vực khác</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Nhu cầu sản phẩm & Chi tiết hợp tác</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Mô tả chủng loại nông sản, sản lượng mong muốn và phương thức giao nhận..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#2E7D32] hover:bg-[#17251C] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    Gửi yêu cầu báo giá xuất khẩu
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
