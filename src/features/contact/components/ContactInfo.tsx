import { MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react'

export const ContactInfo = () => {
  return (
    <div className="w-full flex flex-col space-y-8">
      <div>
        <span className="text-[12px] font-bold text-[#B8860B] uppercase tracking-[0.05em] block mb-2">
          HỆ THỐNG LIÊN LẠC TOÀN CẦU
        </span>
        <h2 className="text-3xl font-serif font-bold text-[#172A1D] tracking-tight mb-6">
          Thông tin liên hệ
        </h2>

        <ul className="space-y-6">
          {/* Address */}
          <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/60 shadow-xs hover:border-[#0FA958]/30 transition-all">
            <div className="w-[52px] h-[52px] rounded-xl bg-[#EAF8F0] border border-[#0FA958]/20 shrink-0 flex items-center justify-center text-[#087750] mt-0.5">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#B8860B] uppercase tracking-[0.05em] block mb-0.5">
                Trụ sở chính
              </span>
              <p className="text-[#172A1D] text-sm leading-relaxed font-semibold">
                Tầng 15, Tòa nhà Agri Tower, 123 Đường Nông Nghiệp, Quận 1, TP. Hồ Chí Minh, Việt Nam
              </p>
            </div>
          </li>

          {/* Email */}
          <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/60 shadow-xs hover:border-[#0FA958]/30 transition-all">
            <div className="w-[52px] h-[52px] rounded-xl bg-[#EAF8F0] border border-[#0FA958]/20 shrink-0 flex items-center justify-center text-[#087750] mt-0.5">
              <Mail className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-[#B8860B] uppercase tracking-[0.05em] block mb-0.5">
                Email trao đổi B2B
              </span>
              <a
                href="mailto:contact@agriglobal.vn"
                className="text-[#172A1D] font-bold hover:text-[#087750] transition-colors block text-sm truncate"
              >
                contact@agriglobal.vn
              </a>
              <a
                href="mailto:export@agriglobal.vn"
                className="text-slate-500 font-medium hover:text-[#087750] transition-colors block text-xs mt-0.5 truncate"
              >
                export@agriglobal.vn (Bộ phận Xuất khẩu)
              </a>
            </div>
          </li>

          {/* Phone */}
          <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200/60 shadow-xs hover:border-[#0FA958]/30 transition-all">
            <div className="w-[52px] h-[52px] rounded-xl bg-[#EAF8F0] border border-[#0FA958]/20 shrink-0 flex items-center justify-center text-[#087750] mt-0.5">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#B8860B] uppercase tracking-[0.05em] block mb-0.5">
                Điện thoại hỗ trợ
              </span>
              <a
                href="tel:+8419006868"
                className="text-[#172A1D] font-bold hover:text-[#087750] transition-colors block text-sm"
              >
                +84 1900 6868 (Hotline 24/7)
              </a>
              <a
                href="tel:+842838383838"
                className="text-slate-500 font-medium hover:text-[#087750] transition-colors block text-xs mt-0.5"
              >
                +84 28 3838 3838 (Văn phòng Điều hành)
              </a>
            </div>
          </li>
        </ul>
      </div>

      {/* B2B Support Commitment Card */}
      <div className="p-6 rounded-2xl border-l-[3px] border-[#B8860B] bg-[#F6F9F6] shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle2 className="w-4 h-4 text-[#087750]" />
          <span className="text-[11px] font-bold text-[#B8860B] uppercase tracking-[0.05em]">
            PHẢN HỒI &amp; HỖ TRỢ
          </span>
        </div>
        <p className="text-[#172A1D] text-sm font-bold mb-3">
          Phản hồi trong vòng 24 giờ làm việc
        </p>
        <p className="text-xs text-slate-600 mb-2 font-medium">Sẵn sàng hỗ trợ đối tác quốc tế các nhu cầu:</p>
        <ul className="text-xs text-[#355440] font-semibold space-y-1.5">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087750]" />
            Nguồn hàng nông sản chuẩn xuất khẩu
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087750]" />
            Yêu cầu báo giá B2B &amp; mẫu sản phẩm
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087750]" />
            Hợp tác phân phối &amp; chuỗi cung ứng
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087750]" />
            Thông tin chứng nhận tiêu chuẩn (EUDR, USDA, ISO)
          </li>
        </ul>
      </div>
    </div>
  )
}

