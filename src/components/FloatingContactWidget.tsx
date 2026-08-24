import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, X } from 'lucide-react'

export const FloatingContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mb-2 p-4 rounded-2xl bg-white shadow-2xl border border-slate-200/80 w-72 flex flex-col gap-3 text-slate-800"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-extrabold text-[#2E7D32] uppercase tracking-wider">
                Liên hệ nhanh B2B
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Phone */}
            <a
              href="tel:0362533133"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-emerald-50 text-slate-700 hover:text-[#2E7D32] transition-all group"
            >
              <div className="w-9 h-9 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block font-medium">Hotline / Call</span>
                <span className="text-xs font-bold block truncate">0362 533 133</span>
              </div>
            </a>

            {/* Zalo */}
            <a
              href="https://zalo.me/0362533133"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition-all group"
            >
              <div className="w-9 h-9 rounded-full bg-[#0068FF] text-white flex items-center justify-center shrink-0 shadow-sm font-bold text-xs group-hover:scale-105 transition-transform">
                Zalo
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block font-medium">Chat Zalo B2B</span>
                <span className="text-xs font-bold block truncate">0362 533 133 (Hana)</span>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:thanhnguyen@humanagriglobal.com"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-cyan-50 text-slate-700 hover:text-cyan-700 transition-all group"
            >
              <div className="w-9 h-9 rounded-full bg-cyan-400 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block font-medium">Email B2B</span>
                <span className="text-xs font-bold block truncate">thanhnguyen@humanagriglobal.com</span>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons Bar */}
      <div className="flex flex-col gap-3">
        {/* Phone Button */}
        <a
          href="tel:0362533133"
          className="w-12 h-12 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all animate-bounce"
          title="Gọi ngay: 0362 533 133"
        >
          <Phone className="w-5 h-5 fill-current" />
        </a>

        {/* Zalo Button */}
        <a
          href="https://zalo.me/0362533133"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#0068FF] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all font-bold text-xs tracking-tight"
          title="Chat Zalo: 0362 533 133"
        >
          Zalo
        </a>

        {/* Email Button */}
        <a
          href="mailto:thanhnguyen@humanagriglobal.com"
          className="w-12 h-12 rounded-full bg-cyan-400 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
          title="Email: thanhnguyen@humanagriglobal.com"
        >
          <Mail className="w-5 h-5" />
        </a>

        {/* Google Maps Location Button */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=S%E1%BB%91+17,+L%C3%B4+I37,+%C4%90%C6%B0%E1%BB%9Dng+DE1,+KCN+M%E1%BB%B9+Ph%C6%B0%E1%BB%9Bc+3,+Ph%C6%B0%E1%BB%9Dng+Th%E1%BB%9Bi+H%C3%B2a"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#E5A93C] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
          title="Xem vị trí trụ sở trên Google Maps"
        >
          <MapPin className="w-5 h-5" />
        </a>
      </div>
    </div>
  )
}
