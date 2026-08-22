import { motion } from 'framer-motion'
import { Navigation, MapPin } from 'lucide-react'

export const ContactMap = () => {
  return (
    <section className="w-full h-[420px] sm:h-[480px] relative bg-gray-100 border-t border-b border-gray-200 overflow-hidden">
      {/* Map Background Graphic */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCo1wBKDKFHjngTRHUw3TdVL823INoLDUMdRDo6yDGytf0wnB8xIjBupHyf2xrpwMM1CjVd_mqcmCnz7daIrD1ftHFmc6dtntwVTtqnXHYPMX8vLZV3tV6d5KxnBV7chzLXAjG61QfU2paxhHeIJjCao6RYPoH3w7n6mNhHRA4Bi8FfkDT4ed26Ky4lSSkeXkU6ip56fo_zm79EQnyAr0WQ2vuepX-39_rPxX0YQuYN5L0edmm2e6j_')`
        }}
      />
      
      {/* Map Pin Animated Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="relative"
        >
          <div className="w-12 h-12 rounded-full bg-emerald-800 text-white flex items-center justify-center shadow-2xl border-2 border-white">
            <MapPin className="w-7 h-7" />
          </div>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-black/30 rounded-full blur-[2px]" />
        </motion.div>
      </div>

      {/* Floating Info Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute bottom-6 left-6 md:left-16 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-100 max-w-sm z-20"
      >
        <div className="flex items-center space-x-2 text-emerald-800 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
          <span className="text-xs font-bold uppercase tracking-wider">Trụ sở điều hành</span>
        </div>
        <h4 className="text-xl font-serif font-bold text-gray-900 mb-1">Human Agri Global</h4>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          Trung tâm điều hành chuỗi cung ứng nông sản toàn cầu tại TP. Hồ Chí Minh.
        </p>
        <a 
          href="https://maps.google.com/?q=Ho+Chi+Minh+City" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-emerald-800 font-semibold text-xs uppercase tracking-wider hover:text-emerald-950 transition-colors group"
        >
          <span>Chỉ đường trên Google Maps</span>
          <Navigation className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </section>
  )
}
