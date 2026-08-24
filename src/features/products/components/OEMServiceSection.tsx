import React from 'react'
import { Award, CheckCircle2, ShieldCheck, Factory, PackageCheck, Sparkles } from 'lucide-react'

export const OEMServiceSection: React.FC = () => {
  const oemCapabilities = [
    {
      icon: Factory,
      title: 'Nhà máy đạt chuẩn FSSC 22000 do SGS chứng nhận',
      desc: 'Dây chuyền sấy thăng hoa chân không & nghiền mịn nông sản theo quy trình vô trùng khép kín, được chứng nhận bởi tập đoàn kiểm định quốc tế SGS.',
      badge: 'FSSC 22000 (SGS)',
    },
    {
      icon: PackageCheck,
      title: 'Gia công Nhãn hiệu riêng (Private Labeling)',
      desc: 'Tư vấn đóng gói đa dạng: túi nhôm zip, bao bì in 8 màu, hộp quà B2B xuất khẩu theo tiêu chuẩn riêng của từng thị trường nhập khẩu.',
      badge: 'OEM / ODM B2B',
    },
    {
      icon: Award,
      title: 'Tiêu chuẩn Kiểm định Xuất khẩu Quốc tế',
      desc: 'Đáp ứng 100% các hàng rào kỹ thuật khắt khe nhất đối với thị trường Mỹ (FDA), Châu Âu (EUDR), Nhật Bản và các quốc gia Hồi giáo (Halal).',
      badge: 'FDA & HALAL',
    },
  ]

  return (
    <section className="my-16 py-12 px-6 md:px-10 bg-gradient-to-br from-slate-900 via-[#07101d] to-[#0d1e12] rounded-3xl text-white relative overflow-hidden border border-emerald-500/20 shadow-2xl">
      {/* Decorative Background Accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2E7D32]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>FSSC 22000 Certified by SGS • B2B OEM / ODM Solution</span>
        </div>

        <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mb-4 leading-tight">
          Giải Pháp Gia Công Thương Hiệu Riêng <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-300 to-emerald-400">
            (OEM / ODM Private Labeling)
          </span>
        </h2>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl mb-10 font-medium">
          Chúng tôi đồng hành cùng các tập đoàn bán lẻ, thương hiệu F&B và nhà nhập khẩu quốc tế trong việc nghiên cứu phát triển công thức, sấy thăng hoa, sấy dẻo và rang đóng gói thành phẩm theo đúng tiêu chuẩn chất lượng và nhận diện thương hiệu riêng.
        </p>

        {/* OEM Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {oemCapabilities.map((cap) => {
            const IconComp = cap.icon
            return (
              <div
                key={cap.title}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-emerald-500/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300">
                    {cap.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-emerald-300 transition-colors">
                  {cap.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {cap.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Commitment Banner */}
        <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-emerald-200">
                Cam kết chất lượng hệ thống FSSC 22000 (Chất lượng kiểm định bởi SGS)
              </h4>
              <p className="text-xs text-slate-300">
                Minh bạch nguồn gốc, kiểm soát vi sinh & kim loại nặng 100% trước khi rời khỏi nhà máy xuất khẩu.
              </p>
            </div>
          </div>
          <a
            href="mailto:contact@humanagri.com?subject=Yêu%20cầu%20Tư%20vấn%20OEM%2FODM%20B2B"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Yêu cầu Tư vấn OEM</span>
          </a>
        </div>
      </div>
    </section>
  )
}
