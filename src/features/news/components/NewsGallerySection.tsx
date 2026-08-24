import React from 'react'
import { motion } from 'framer-motion'
import { Camera, MapPin } from 'lucide-react'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop'

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Vùng Trồng Cà Phê Cầu Đất (1.600m)',
    location: 'Lâm Đồng, Việt Nam',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'g-2',
    title: 'Vùng Nguyên Liệu Hồ Tiêu & Quế Hữu Cơ',
    location: 'Gia Lai & Quảng Nam',
    img: 'https://images.unsplash.com/photo-1595838761294-8bf1f855d4aa?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'g-3',
    title: 'Hệ Thống Kho Lạnh Kiểm Soát Khí Quyển CA',
    location: 'Hải Phòng & TP.HCM',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'g-4',
    title: 'Cảng Xuất Khẩu Nông Sản Đi Châu Âu',
    location: 'Cảng Cát Lái, Việt Nam',
    img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
  },
]

export const NewsGallerySection: React.FC = () => {
  return (
    <section className="mb-10 pt-6 mt-8 border-t border-slate-200/80">
      <div className="flex items-center justify-between mb-7">
        <div>
          <span className="text-[11px] font-black text-[#2D873A] uppercase tracking-widest block mb-1">
            THƯ VIỆN HÌNH ẢNH B2B
          </span>
          <h2 className="text-2xl md:text-[28px] font-extrabold text-[#17251C]">
            Vùng Nguyên Liệu &amp; Hạ Tầng Chuỗi Cung Ứng
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl">
          <Camera className="w-4 h-4 text-[#2D873A]" />
          <span>Hình ảnh thực tế từ dự án</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group relative overflow-hidden rounded-[18px] aspect-[4/3] bg-[#F2F5F2] cursor-pointer shadow-[0_8px_24px_rgba(18,42,30,.05)] hover:shadow-[0_16px_36px_rgba(18,42,30,.08)] transition-all duration-300"
          >
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = FALLBACK_IMAGE
              }}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
            {/* Consistent bottom overlay */}
            <div
              className="absolute inset-0 p-5 flex flex-col justify-end"
              style={{
                background:
                  'linear-gradient(to top, rgba(6,26,16,.80) 0%, rgba(6,26,16,.30) 48%, rgba(6,26,16,0) 75%)',
              }}
            >
              <span
                className="flex items-center gap-1 mb-1.5"
                style={{ fontSize: '14px', fontWeight: 650, color: '#F4C542' }}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                {item.location}
              </span>
              <h3 className="text-[13px] font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors duration-300">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
