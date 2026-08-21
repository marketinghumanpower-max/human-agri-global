import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Shield, Sparkles } from 'lucide-react'

export const MarketPositioningSection: React.FC = () => {
  return (
    <section className="bg-[#f4f8f3] py-24 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Close-up Imagery + 3D Canvas Dual Presentation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Primary Close-up Editorial Image */}
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl group border border-emerald-900/20">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK6BGe9ttUR3H_VfEVseeb4n-_ZCebfqmqp1x_fsSIzOmQCxiu1Q4Gu0amLGXNRZ8ITvshBhoh9ZyOIGQfssA0AtiiheFEGmysq4YucFYrXHlgBsIhSMq3XI-BbGlwqJJgOL2tVAWEW5nkKxDIM5cLCwFBzibA7B8pQ5QlJIDnr3fx16okfGKrWutOZMBrTJ8p84-jp-ozDBxElDi0B1Ph1KFOUZIq5Gv3R8jeOJvgYTUfDBKSS-vB"
                alt="Expert hands inspecting harvested grains"
                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

              {/* Float Glassmorphism Tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/85 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-700 text-white">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Nông nghiệp tuần hoàn</h4>
                    <p className="text-xs text-gray-600">Kiểm soát 100% dư lượng thuốc bảo vệ thực vật</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-200/60 text-emerald-900 text-xs font-black uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              Sự đồng điệu hoàn hảo
            </div>

            <h2 className="text-3xl md:text-5xl font-black leading-tight text-gray-900 tracking-tight mb-6">
              Chất lượng định hình vị thế
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-600 font-medium mb-8">
              Sự thấu hiểu sâu sắc về nhu cầu bản địa kết hợp cùng năng lực sản xuất chuẩn quốc tế tạo nên lợi thế cạnh tranh độc tôn. Mỗi thị trường là một câu chuyện riêng, và chúng tôi có chuyên môn để kể câu chuyện đó qua từng sản phẩm.
            </p>

            {/* Feature Highlights Grid */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-emerald-100/80 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-0.5">Tiêu chuẩn kiểm định khép kín</h4>
                  <p className="text-xs text-gray-500">Mỗi lô hàng xuất khẩu đều đi kèm chứng thư phân tích độc lập từ phòng lab đạt ISO 17025.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-emerald-100/80 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-0.5">Chuỗi logistics bảo quản lạnh</h4>
                  <p className="text-xs text-gray-500">Duy trì độ ẩm và nhiệt độ nghiêm ngặt suốt hành trình hải trình từ cảng tới kho bãi đối tác.</p>
                </div>
              </div>
            </div>

            {/* Ecosystem CTA Button */}
            <button className="h-12 px-8 bg-[#2E7D32] hover:bg-[#17251C] text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-lg shadow-emerald-800/20 inline-flex items-center gap-2 group">
              <span>Tìm hiểu hệ sinh thái</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
