import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, Loader2 } from 'lucide-react'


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
    // Simulate API submission call
    await new Promise((resolve) => setTimeout(resolve, 1200))
    console.log('Submitted contact form:', data)
    setIsSubmitted(true)
    reset()
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-emerald-950/5 relative overflow-hidden">
      <div className="mb-8">
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-2">Gửi yêu cầu tư vấn</h3>
        <p className="text-gray-600 text-sm sm:text-base">
          Điền thông tin bên dưới, chuyên viên tư vấn của Human Agri Global sẽ phản hồi bạn trong vòng 24 giờ làm việc.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="py-12 px-6 text-center flex flex-col items-center justify-center bg-emerald-50 rounded-2xl border border-emerald-200"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-serif font-bold text-emerald-900 mb-2">Gửi lời nhắn thành công!</h4>
            <p className="text-emerald-800 max-w-md mb-6 text-sm sm:text-base">
              Cảm ơn bạn đã liên hệ. Đội ngũ Human Agri Global đã nhận được thông tin và sẽ phản hồi sớm nhất.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-2.5 bg-emerald-700 text-white rounded-full font-medium hover:bg-emerald-800 transition-colors shadow-md text-sm"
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
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="relative pt-4">
                <input
                  type="text"
                  id="fullName"
                  placeholder=" "
                  {...register('fullName')}
                  className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200"
                />
                <label
                  htmlFor="fullName"
                  className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
                >
                  Họ và tên *
                </label>
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="relative pt-4">
                <input
                  type="email"
                  id="email"
                  placeholder=" "
                  {...register('email')}
                  className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
                >
                  Địa chỉ Email *
                </label>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="relative pt-4">
                <input
                  type="tel"
                  id="phone"
                  placeholder=" "
                  {...register('phone')}
                  className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
                >
                  Số điện thoại *
                </label>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Company */}
              <div className="relative pt-4">
                <input
                  type="text"
                  id="company"
                  placeholder=" "
                  {...register('company')}
                  className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200"
                />
                <label
                  htmlFor="company"
                  className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
                >
                  Tên công ty / Tổ chức
                </label>
              </div>
            </div>

            {/* Inquiry Category Select */}
            <div className="pt-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                Nhu cầu hợp tác *
              </label>
              <select
                {...register('inquiryType')}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 font-medium focus:border-emerald-600 focus:bg-white focus:outline-none transition-all duration-200 text-sm"
              >
                <option value="export">Hợp tác Xuất khẩu Nông sản</option>
                <option value="farm_partner">Đối tác Vùng trồng & Chuỗi cung ứng</option>
                <option value="logistics">Dịch vụ Logistics & Chuỗi lạnh</option>
                <option value="quotation">Yêu cầu Báo giá & Catalogs</option>
                <option value="other">Vấn đề khác</option>
              </select>
            </div>

            {/* Subject */}
            <div className="relative pt-4">
              <input
                type="text"
                id="subject"
                placeholder=" "
                {...register('subject')}
                className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200"
              />
              <label
                htmlFor="subject"
                className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
              >
                Tiêu đề / Chủ đề *
              </label>
              {errors.subject && (
                <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
              )}
            </div>

            {/* Message */}
            <div className="relative pt-4">
              <textarea
                id="message"
                rows={4}
                placeholder=" "
                {...register('message')}
                className="peer w-full border-b border-gray-300 bg-transparent pb-2 pt-2 text-gray-900 focus:border-b-2 focus:border-emerald-700 focus:outline-none transition-colors duration-200 resize-none"
              />
              <label
                htmlFor="message"
                className="absolute left-0 top-0 text-sm font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:text-emerald-700 pointer-events-none"
              >
                Nội dung chi tiết lời nhắn *
              </label>
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-900/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Đang gửi thông tin...</span>
                </>
              ) : (
                <>
                  <span>GỬI LỜI NHẮN</span>
                  <Send className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
