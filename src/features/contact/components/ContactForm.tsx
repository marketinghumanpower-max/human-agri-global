import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, Loader2, ChevronDown } from 'lucide-react'

const contactSchema = z.object({
  fullName: z.string().min(2, 'Vui lòng nhập họ và tên của bạn'),
  email: z.string().email('Địa chỉ email không hợp lệ'),
  phone: z.string().min(9, 'Số điện thoại không hợp lệ'),
  company: z.string().optional(),
  inquiryType: z.enum(['export', 'farm_partner', 'logistics', 'quotation', 'other'] as const),
  subject: z.string().min(3, 'Vui lòng nhập chủ đề tư vấn'),
  message: z.string().min(10, 'Nội dung thông điệp cần ít nhất 10 ký tự'),
})

type ContactFormData = z.infer<typeof contactSchema>

export const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: 'export',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    console.log('Submitted contact form:', data)
    setIsSubmitted(true)
    reset()
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_16px_40px_rgba(18,42,30,0.07)] border border-[rgba(20,52,36,0.07)] relative overflow-hidden">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-3xl font-serif font-bold text-[#172A1D] tracking-tight leading-tight mb-2.5">
          Gửi yêu cầu tư vấn
        </h2>
        <p className="text-[#6B7788] text-sm sm:text-base leading-relaxed">
          Điền thông tin bên dưới, chuyên viên tư vấn của Human Agri Global sẽ phản hồi bạn trong vòng 24 giờ làm việc.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="py-12 px-6 text-center flex flex-col items-center justify-center bg-[#F6F9F6] rounded-2xl border border-[#0FA958]/20"
          >
            <div className="w-14 h-14 rounded-full bg-[#087750] text-white flex items-center justify-center mb-4 shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#172A1D] mb-2">
              Yêu cầu của bạn đã được gửi thành công
            </h3>
            <p className="text-slate-600 max-w-md mb-6 text-sm leading-relaxed">
              Cảm ơn bạn đã liên hệ. Đội ngũ Human Agri Global đã ghi nhận thông tin và sẽ phản hồi trong vòng 24 giờ làm việc.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-2.5 bg-[#087750] text-white rounded-full font-bold hover:bg-[#065e3f] transition-all shadow-md text-sm"
            >
              Gửi yêu cầu khác
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                  Họ và tên <span className="text-[#0FA958]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  placeholder="Ví dụ: Nguyễn Văn A"
                  {...register('fullName')}
                  className={`w-full min-h-[52px] px-4 rounded-xl border bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:outline-none transition-all duration-200 ${
                    errors.fullName
                      ? 'border-[#D85B61] focus:ring-2 focus:ring-[#D85B61]/15'
                      : 'border-[#DCE5DF] focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[#C94B52] text-xs mt-1.5">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                  Địa chỉ Email <span className="text-[#0FA958]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@company.com"
                  {...register('email')}
                  className={`w-full min-h-[52px] px-4 rounded-xl border bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:outline-none transition-all duration-200 ${
                    errors.email
                      ? 'border-[#D85B61] focus:ring-2 focus:ring-[#D85B61]/15'
                      : 'border-[#DCE5DF] focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10'
                  }`}
                />
                {errors.email && (
                  <p className="text-[#C94B52] text-xs mt-1.5">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Row 2: Phone & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="phone" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                  Số điện thoại <span className="text-[#0FA958]">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+84 901 234 567"
                  {...register('phone')}
                  className={`w-full min-h-[52px] px-4 rounded-xl border bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:outline-none transition-all duration-200 ${
                    errors.phone
                      ? 'border-[#D85B61] focus:ring-2 focus:ring-[#D85B61]/15'
                      : 'border-[#DCE5DF] focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10'
                  }`}
                />
                {errors.phone && (
                  <p className="text-[#C94B52] text-xs mt-1.5">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="company" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                  Tên công ty / Tổ chức
                </label>
                <input
                  type="text"
                  id="company"
                  placeholder="Ví dụ: Global Agri Corp"
                  {...register('company')}
                  className="w-full min-h-[52px] px-4 rounded-xl border border-[#DCE5DF] bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            {/* Inquiry Category Select */}
            <div>
              <label htmlFor="inquiryType" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                Nhu cầu hợp tác <span className="text-[#0FA958]">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquiryType"
                  {...register('inquiryType')}
                  className="w-full min-h-[52px] px-4 pr-10 rounded-xl border border-[#DCE5DF] bg-white text-sm text-[#1F2D24] font-medium focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10 focus:outline-none appearance-none transition-all duration-200 cursor-pointer"
                >
                  <option value="export">Hợp tác Xuất khẩu Nông sản (Cà phê, Hồ tiêu, Quế, Cashew...)</option>
                  <option value="farm_partner">Đối tác Vùng trồng &amp; Chuỗi cung ứng</option>
                  <option value="logistics">Dịch vụ Logistics &amp; Chuỗi lạnh CA</option>
                  <option value="quotation">Yêu cầu Báo giá B2B &amp; Catalogs</option>
                  <option value="other">Vấn đề hợp tác khác</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                Chủ đề tư vấn <span className="text-[#0FA958]">*</span>
              </label>
              <input
                type="text"
                id="subject"
                placeholder="Nhập tiêu đề hoặc nhu cầu chính"
                {...register('subject')}
                className={`w-full min-h-[52px] px-4 rounded-xl border bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:outline-none transition-all duration-200 ${
                  errors.subject
                    ? 'border-[#D85B61] focus:ring-2 focus:ring-[#D85B61]/15'
                    : 'border-[#DCE5DF] focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10'
                }`}
              />
              {errors.subject && (
                <p className="text-[#C94B52] text-xs mt-1.5">{errors.subject.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block mb-2 text-[13px] font-semibold text-[#355440]">
                Nội dung chi tiết lời nhắn <span className="text-[#0FA958]">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Mô tả chi tiết về sản phẩm, số lượng, tiêu chuẩn chất lượng hoặc thị trường mục tiêu..."
                {...register('message')}
                className={`w-full p-4 rounded-xl border bg-white text-sm text-[#1F2D24] placeholder-slate-400 focus:outline-none transition-all duration-200 resize-y min-h-[130px] leading-relaxed ${
                  errors.message
                    ? 'border-[#D85B61] focus:ring-2 focus:ring-[#D85B61]/15'
                    : 'border-[#DCE5DF] focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/10'
                }`}
              />
              {errors.message && (
                <p className="text-[#C94B52] text-xs mt-1.5">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[50px] px-8 bg-[#087750] hover:bg-[#065e3f] text-white rounded-full font-bold text-sm transition-all duration-200 flex items-center justify-center space-x-2 shadow.md hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(8,119,80,0.18)] active:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang gửi...</span>
                  </>
                ) : (
                  <>
                    <span>Gửi yêu cầu tư vấn</span>
                    <Send className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

