import { motion } from 'framer-motion'
import { Navigation, MapPin } from 'lucide-react'

export const ContactMap = () => {
  return (
    <section className="w-full relative bg-slate-100 border-t border-b border-slate-200/80 overflow-hidden">
      {/* Interactive Google Map Embed */}
      <div className="w-full h-[420px] sm:h-[480px] relative z-0">
        <iframe
          title="Vị trí trụ sở Human Agri Global"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.2891963491295!2d106.6022839!3d11.0917246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174cdbc2b012345%3A0x6b9d885a069d2d0!2zS0NOIE3hu7kgUGjGsOG7m2MgMywgVGjhu5tpIEjDsmEsIEIgbmjDsyBExrDGoW5n!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'contrast(1.02) saturate(0.95)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </div>

      {/* Compact Map Overlay Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-4 left-4 right-4 sm:right-auto sm:left-12 sm:bottom-10 bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-2xl shadow-[0_14px_32px_rgba(18,42,30,0.10)] border border-[rgba(20,52,36,0.08)] max-w-sm z-10"
      >
        <div className="flex items-center space-x-2 text-[#087750] mb-1.5">
          <MapPin className="w-4 h-4 text-[#0FA958]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">Trụ sở điều hành</span>
        </div>
        <h3 className="text-lg font-serif font-bold text-[#172A1D] mb-1">Human Agri Global</h3>
        <p className="text-xs text-slate-600 mb-4 leading-relaxed font-medium">
          Số 17, Lô I37, Đường DE1, KCN Mỹ Phước 3, Phường Thới Hòa, TP. Hồ Chí Minh, Việt Nam
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=S%E1%BB%91+17,+L%C3%B4+I37,+%C4%90%C6%B0%E1%BB%9Dng+DE1,+KCN+M%E1%BB%B9+Ph%C6%B0%E1%BB%9Bc+3,+Ph%C6%B0%E1%BB%9Dng+Th%E1%BB%9Bi+H%C3%B2a"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-[#087750] font-bold text-xs hover:text-[#065e3f] transition-colors group"
        >
          <span>Xem chỉ đường →</span>
          <Navigation className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>
    </section>
  )
}

