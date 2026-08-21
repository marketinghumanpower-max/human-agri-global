import React from 'react'
import { motion } from 'framer-motion'
import { Camera, MapPin } from 'lucide-react'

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
    <section className="mb-20 pt-8 border-t border-slate-200">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-xs font-black text-[#2E7D32] uppercase tracking-widest block mb-1">
            THƯ VIỆN HÌNH ẢNH B2B
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#17251C]">
            Vùng Nguyên Liệu & Hạ Tầng Chuỗi Cung Ứng
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl">
          <Camera className="w-4 h-4 text-[#2E7D32]" />
          <span>Hình ảnh thực tế từ dự án</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17251C]/90 via-[#17251C]/30 to-transparent p-5 flex flex-col justify-end transition-opacity duration-300">
              <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1 mb-1">
                <MapPin className="w-3 h-3" />
                {item.location}
              </span>
              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
