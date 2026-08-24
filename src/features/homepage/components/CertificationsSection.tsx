import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, CheckCircle2, Award, FileCheck, ExternalLink, Download, Sparkles, X, Eye } from 'lucide-react'

export const CertificationsSection: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])
  const [selectedCert, setSelectedCert] = useState<any | null>(null)

  const certs = [
    {
      id: 'iso',
      title: 'FSSC / ISO 22000',
      tag: 'ISO 22000:2018 Standard',
      certNo: 'BVQA-ISO-22000',
      desc: 'Hệ thống quản lý an toàn thực phẩm',
      detail: 'Chứng nhận hệ thống quản lý an toàn thực phẩm ISO 22000:2018 kiểm soát toàn bộ chuỗi rang, xay, chế biến và đóng gói cà phê & nông sản.',
      features: [
        'Kiểm soát mối nguy HACCP tích hợp',
        'Truy xuất nguồn gốc 100% lô hàng',
        'Định kỳ đánh giá & kiểm định chất lượng',
      ],
      img: '/images/certs/cert-iso22000.png',
      issuer: 'BVQA International Certification',
    },
    {
      id: 'fda',
      title: 'FDA',
      tag: 'U.S. FDA Facility Registration',
      certNo: 'FDA-REG-104968366',
      desc: 'Cơ sở đăng ký FDA phù hợp',
      detail: 'Đăng ký cơ sở với Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ (U.S. FDA), đáp ứng các yêu cầu khắt khe của Luật Đạo luật An toàn Thực phẩm FSMA.',
      features: [
        'Mã số đăng ký xuất khẩu chính ngạch Mỹ',
        'Chấp hành nghiêm ngặt chuẩn FSVP',
        'Hồ sơ kiểm định thành phần & độ ẩm',
      ],
      img: '/images/certs/cert-fda.png',
      issuer: 'U.S. Food & Drug Administration',
    },
    {
      id: 'halal',
      title: 'HALAL',
      tag: 'JAKIM Halal Certification Scheme',
      certNo: 'VNHALAC/24-107',
      desc: 'Phù hợp cho chương trình Halal',
      detail: 'Chứng nhận Halal đạt tiêu chuẩn quốc tế được công nhận bởi JAKIM (Malaysia), đáp ứng đầy đủ yêu cầu xuất khẩu sang thị trường các quốc gia Hồi giáo.',
      img: '/images/certs/cert-halal.png',
      issuer: 'Halal Certification Scheme (JAKIM Recognized)',
    },
  ]

  return (
    <section className="py-[96px] bg-gradient-to-b from-[#f4f8f5] via-[#eaf3ed] to-[#f4f8f5] relative overflow-hidden border-b border-slate-200/80" id="certifications">
      {/* Background Subtle Gradient Flares */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#0fa958]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px] relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-[#08794A] bg-[#0fa958]/12 border border-[#0fa958]/30 uppercase mb-4 shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-[#0fa958]" />
            {t('home:certifications.badge', 'CHỨNG NHẬN & TUÂN THỦ QUỐC TẾ')}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#07101d] tracking-tight leading-tight mb-4"
          >
            Hệ thống Chứng nhận Quốc tế & Tuân thủ Minh bạch
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg font-normal leading-relaxed"
          >
            Sản phẩm nông sản xuất khẩu đòi hỏi quy trình sản xuất nghiêm ngặt, đảm bảo an toàn thực phẩm, hệ thống tài liệu đầy đủ và phạm vi chứng nhận minh bạch.
          </motion.p>
        </div>

        {/* Top Feature Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14 bg-white/90 backdrop-blur-md p-4 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100/60">
            <CheckCircle2 className="w-6 h-6 text-[#0fa958] flex-shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-[#07101d] uppercase">FSSC / ISO 22000</div>
              <div className="text-[11px] text-slate-500 font-medium">Food Safety System</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100/60">
            <CheckCircle2 className="w-6 h-6 text-[#0fa958] flex-shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-[#07101d] uppercase">FDA Registered</div>
              <div className="text-[11px] text-slate-500 font-medium">Mã số xuất khẩu Mỹ</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100/60">
            <CheckCircle2 className="w-6 h-6 text-[#0fa958] flex-shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-[#07101d] uppercase">HALAL Certified</div>
              <div className="text-[11px] text-slate-500 font-medium">Chuẩn JAKIM Quốc Tế</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100/60">
            <CheckCircle2 className="w-6 h-6 text-[#0fa958] flex-shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-[#07101d] uppercase">HACCP Standards</div>
              <div className="text-[11px] text-slate-500 font-medium">Phân tích mối nguy</div>
            </div>
          </div>
        </motion.div>

        {/* 3 Brand New Certificate Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {(certs || []).map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[32px] p-7 border border-slate-200/90 shadow-[0_12px_36px_rgba(7,16,29,0.06)] hover:shadow-[0_24px_54px_rgba(7,16,29,0.12)] hover:border-[#0fa958]/50 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                {/* Top Green Category Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex items-center gap-2 bg-[#0fa958] text-white px-4 py-2 rounded-2xl font-black text-base shadow-sm">
                    <Award className="w-4 h-4 text-emerald-200" />
                    <span>{c.title}</span>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-emerald-50 text-[#08794A] border border-emerald-200">
                    {c.certNo}
                  </span>
                </div>

                {/* Certificate Scan Document Box */}
                <div
                  onClick={() => setSelectedCert(c)}
                  className="relative rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100/60 p-3 shadow-inner mb-6 flex items-center justify-center h-[380px] cursor-pointer group/img"
                >
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-contain rounded-xl shadow-md group-hover/img:scale-102 transition-transform duration-300 bg-white"
                  />
                  {/* Hover Overlay with Preview Icon */}
                  <div className="absolute inset-0 bg-[#07101d]/60 backdrop-blur-[2px] opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2 rounded-2xl">
                    <div className="w-12 h-12 rounded-full bg-[#0fa958] flex items-center justify-center shadow-lg">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">Xem bản sao phóng to</span>
                  </div>
                </div>

                {/* Title & Main Text */}
                <h3 className="text-xl font-black text-[#07101d] mb-2 group-hover:text-[#08794A] transition-colors">
                  {c.desc}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                  {c.detail}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  {c.features?.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0fa958] flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 truncate max-w-[180px]">
                  {c.issuer}
                </span>
                <button
                  onClick={() => setSelectedCert(c)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#08794A] hover:text-[#0fa958] transition-colors cursor-pointer"
                >
                  <span>Chi tiết</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust & Download Profile Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 bg-gradient-to-r from-[#07101d] via-[#0d2616] to-[#07101d] p-8 md:p-10 rounded-3xl text-white shadow-2xl border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-[#0fa958]/20 border border-[#0fa958]/40 flex items-center justify-center shrink-0">
              <FileCheck className="w-7 h-7 text-[#4ade80]" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-white mb-1">
                Yêu cầu Bộ Hồ Sơ Chứng Nhận & Kiểm Định (COA / ISO / FDA)
              </h4>
              <p className="text-xs sm:text-sm text-emerald-100/80 font-normal">
                Cung cấp đầy đủ chứng thư kiểm nghiệm vi sinh, kim loại nặng, độ ẩm & bản sao chứng nhận cho từng hợp đồng B2B.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-2xl bg-[#0fa958] hover:bg-[#078f4b] text-white text-sm font-bold shadow-lg transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Yêu Cầu Kiểm Định</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Modal Zoom Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-xl bg-[#0fa958] text-white font-extrabold text-xs">
                  {selectedCert.title}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{selectedCert.desc}</h3>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 mb-4 flex items-center justify-center">
                <img
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  className="max-h-[60vh] object-contain rounded-xl shadow-md"
                />
              </div>

              <p className="text-sm text-slate-600 leading-relaxed font-normal mb-4">
                {selectedCert.detail}
              </p>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
