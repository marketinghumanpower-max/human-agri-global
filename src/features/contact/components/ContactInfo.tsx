import { MapPin, Mail, Phone, Quote } from 'lucide-react'

export const ContactInfo = () => {
  return (
    <div className="w-full flex flex-col space-y-10">
      <div>
        <span className="text-xs font-bold text-[#B8860B] uppercase tracking-widest block mb-2">
          HỆ THỐNG LIÊN LẠC
        </span>
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-6">
          Thông tin liên hệ
        </h3>
        
        <ul className="space-y-8">
          {/* Address */}
          <li className="flex items-start space-x-5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 flex-shrink-0 flex items-center justify-center text-emerald-800 border border-emerald-200 mt-1">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#B8860B] uppercase tracking-wider mb-1">
                Trụ sở chính
              </h4>
              <p className="text-gray-700 text-base leading-relaxed font-normal">
                Tầng 15, Tòa nhà Agri Tower, 123 Đường Nông Nghiệp, Quận 1, TP. Hồ Chí Minh, Việt Nam
              </p>
            </div>
          </li>

          {/* Email */}
          <li className="flex items-start space-x-5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 flex-shrink-0 flex items-center justify-center text-emerald-800 border border-emerald-200 mt-1">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#B8860B] uppercase tracking-wider mb-1">
                Email trao đổi
              </h4>
              <a 
                href="mailto:hello@agriglobal.vn" 
                className="text-gray-900 font-medium hover:text-emerald-700 transition-colors block text-base"
              >
                hello@agriglobal.vn
              </a>
              <a 
                href="mailto:support@agriglobal.vn" 
                className="text-gray-900 font-medium hover:text-emerald-700 transition-colors block text-base"
              >
                support@agriglobal.vn
              </a>
            </div>
          </li>

          {/* Phone */}
          <li className="flex items-start space-x-5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 flex-shrink-0 flex items-center justify-center text-emerald-800 border border-emerald-200 mt-1">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#B8860B] uppercase tracking-wider mb-1">
                Điện thoại hỗ trợ
              </h4>
              <a 
                href="tel:+8419006868" 
                className="text-gray-900 font-medium hover:text-emerald-700 transition-colors block text-base"
              >
                +84 1900 6868 (Hotline 24/7)
              </a>
              <a 
                href="tel:+8428383838" 
                className="text-gray-900 font-medium hover:text-emerald-700 transition-colors block text-base"
              >
                +84 28 3838 3838 (Văn phòng)
              </a>
            </div>
          </li>
        </ul>
      </div>

      {/* Quote Banner */}
      <div className="p-6 sm:p-8 rounded-2xl border-l-4 border-[#B8860B] bg-emerald-950/5 relative overflow-hidden">
        <Quote className="w-10 h-10 text-emerald-900/10 absolute -right-2 -bottom-2" />
        <p className="text-gray-800 text-base italic font-serif leading-relaxed relative z-10">
          "Cam kết mang đến những giải pháp nông sản toàn diện và minh bạch nhất cho các đối tác toàn cầu."
        </p>
      </div>
    </div>
  )
}
