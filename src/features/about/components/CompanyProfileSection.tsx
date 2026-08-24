import React from 'react'
import { FileText, Download, ShieldCheck, Award, Building2, CheckCircle } from 'lucide-react'

export const CompanyProfileSection: React.FC = () => {
  return (
    <section className="my-16 py-10 px-6 md:px-10 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-xs">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Info & Cert Highlights */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Hồ Sơ Năng Lực & Chứng Nhận Quốc Tế</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 leading-tight">
            Chứng Nhận FSSC 22000 (SGS) & B2B Profile Doanh Nghiệp
          </h2>

          <p className="text-slate-600 text-sm leading-relaxed font-medium">
            Hệ thống quản lý an toàn thực phẩm của nhà máy chế biến được chứng nhận đạt chuẩn <strong className="text-slate-900 font-bold">FSSC 22000 cấp bởi tổ chức kiểm định quốc tế SGS</strong> đối với BANACO EXPORT PROCESSING TECHNOLOGY JOINT STOCK COMPANY, khẳng định năng lực cung ứng nông sản hàng đầu cho chuỗi giá trị toàn cầu.
          </p>

          {/* Cert Badge List */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              'FSSC 22000 (SGS)',
              'ISO 22000:2018',
              'HACCP System',
              'FDA Registered',
              'HALAL Certified',
              'EUDR Compliant',
            ].map((cert) => (
              <span
                key={cert}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-2xs"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Right: B2B Profile Card & Action */}
        <div className="shrink-0 p-6 rounded-2xl bg-gradient-to-br from-emerald-900 to-slate-900 text-white shadow-xl border border-emerald-500/30 max-w-sm w-full space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 block">
                B2B EXPORT CATALOG
              </span>
              <h3 className="text-sm font-bold text-white">Company Profile 2026</h3>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Tải về bộ Hồ sơ năng lực xuất khẩu đầy đủ bao gồm chứng nhận SGS, chỉ tiêu kỹ thuật nông sản sấy & quy trình OEM/ODM.
          </p>

          <a
            href="/logo-official.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Xem Hồ Sơ & Chứng Nhận B2B</span>
          </a>
        </div>
      </div>
    </section>
  )
}
