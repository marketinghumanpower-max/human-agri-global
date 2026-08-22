import type { PrivacySection } from '../types/privacy'

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'muc-dich-thu-thap',
    num: '01',
    title: 'Mục đích thu thập thông tin',
    shortTitle: 'Mục đích thu thập',
    iconName: 'target',
    description: 'Đảm bảo quá trình giao thương nông sản diễn ra an toàn, minh bạch và đúng pháp luật.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Human Agri Global thu thập thông tin cá nhân và dữ liệu doanh nghiệp của bạn nhằm mục đích cung cấp, duy trì và nâng cao chất lượng dịch vụ thương mại nông sản quốc tế, xử lý các hợp đồng xuất nhập khẩu B2B và duy trì kênh liên lạc thông suốt.',
      },
      {
        type: 'info',
        content:
          'Mục tiêu cốt lõi của chúng tôi là bảo đảm các giao dịch xuất khẩu nông sản (cà phê, hạt điều, tiêu, gạo, trái cây) giữa đối tác quốc tế và vùng trồng Việt Nam luôn diễn ra suôn sẻ, tuân thủ các quy định về kiểm định chất lượng và bảo mật thương mại.',
      },
      {
        type: 'list',
        content: [
          'Xác minh tư cách pháp nhân và năng lực tài chính của doanh nghiệp đối tác nhập khẩu.',
          'Xử lý yêu cầu báo giá hàng hóa, gửi mẫu thử nghiệm sản phẩm nông sản và lập hợp đồng thương mại.',
          'Cung cấp chứng thư kiểm định chất lượng (SGS, Eurofins, Phytosanitary Certificate) tương ứng với từng lô hàng.',
          'Cập nhật tiến độ vận tải hải quan, vận đơn đường biển (Bill of Lading) và tư vấn hạ tầng logistics.',
        ],
      },
    ],
  },
  {
    id: 'pham-vi-thu-thap',
    num: '02',
    title: 'Phạm vi thu thập thông tin',
    shortTitle: 'Phạm vi thu thập',
    iconName: 'database',
    description: 'Chi tiết các nhóm dữ liệu doanh nghiệp và đại diện giao dịch được lưu trữ.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Để phục vụ các quy trình xuất nhập khẩu nông sản chuyên nghiệp, chúng tôi có thể thu thập các nhóm dữ liệu sau khi bạn tương tác trên nền tảng:',
      },
      {
        type: 'list',
        content: [
          'Thông tin định danh doanh nghiệp: Tên công ty, mã số thuế, mã doanh nghiệp xuất nhập khẩu (EORI/FDA Code), tên người đại diện pháp luật và chức vụ.',
          'Thông tin liên lạc thương mại: Địa chỉ email doanh nghiệp, số điện thoại trực tiếp, địa chỉ trụ sở chính và địa chỉ kho bãi/cảng nhận hàng.',
          'Thông tin giao dịch & Hợp đồng: Lịch sử đơn hàng xuất khẩu, bảng báo giá từng mặt hàng, chứng thư thanh toán L/C (Letter of Credit) hoặc T/T được mã hóa bảo mật.',
          'Dữ liệu kỹ thuật & Truy cập: Địa chỉ IP, loại trình duyệt, nhật ký truy cập hệ thống và lịch sử xem danh mục nông sản xuất khẩu.',
        ],
      },
      {
        type: 'warning',
        content:
          'Chúng tôi tuyệt đối không thu thập các dữ liệu cá nhân nhạy cảm không liên quan đến hoạt động thương mại B2B hoặc không được pháp luật hiện hành cho phép.',
      },
    ],
  },
  {
    id: 'su-dung-thong-tin',
    num: '03',
    title: 'Sử dụng thông tin',
    shortTitle: 'Sử dụng thông tin',
    iconName: 'cpu',
    description: 'Cam kết khai thác dữ liệu đúng mục đích hợp đồng thương mại.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Mọi dữ liệu thu thập được khai thác duy nhất cho các hoạt động vận hành hệ thống và thực thi hợp đồng cung ứng nông sản. Chúng tôi cam kết không bán, cho thuê hoặc chia sẻ dữ liệu doanh nghiệp cho bên thứ ba vì mục đích tiếp thị khi chưa có sự đồng ý bằng văn bản.',
      },
      {
        type: 'success',
        content:
          'Dữ liệu của bạn được quản lý nghiêm ngặt theo tiêu chuẩn quốc tế ISO/IEC 27001 về An toàn thông tin và Quy định bảo vệ dữ liệu chung (GDPR) khi giao thương với thị trường Châu Âu.',
      },
    ],
  },
  {
    id: 'chia-se-thong-tin',
    num: '04',
    title: 'Chia sẻ thông tin với bên thứ ba',
    shortTitle: 'Chia sẻ thông tin',
    iconName: 'share-2',
    description: 'Phạm vi hợp tác với các tổ chức kiểm định, hãng tàu và cơ quan nhà nước.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Human Agri Global chỉ chia sẻ thông tin cần thiết với các đối tác chiến lược được ủy quyền nhằm hoàn tất quy trình xuất khẩu lô hàng:',
      },
      {
        type: 'list',
        content: [
          'Hãng tàu & Đơn vị Logistics: Cung cấp thông tin địa chỉ cảng nhận và người nhận hàng (Consignee) để phát hành Vận đơn đường biển (B/L).',
          'Tổ chức kiểm định chất lượng: Gửi thông tin lô hàng tới SGS, Bureau Veritas hoặc Vinacontrol để thực hiện giám định chất lượng và cấp chứng thư.',
          'Cơ quan Hải quan & Thuế: Khai báo hồ sơ hải quan xuất nhập khẩu theo quy định bắt buộc của pháp luật Việt Nam và nước nhập khẩu.',
        ],
      },
    ],
  },
  {
    id: 'bao-mat-thong-tin',
    num: '05',
    title: 'Bảo mật & Mã hóa dữ liệu',
    shortTitle: 'Bảo mật & Mã hóa',
    iconName: 'shield-check',
    description: 'Hạ tầng hạ mã hóa SSL 256-bit và hệ thống tường lửa đa tầng bảo vệ thông tin.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Chúng tôi triển khai các giải pháp an ninh mạng hàng đầu nhằm ngăn chặn truy cập trái phép, tiết lộ hoặc phá hủy dữ liệu thương mại của khách hàng.',
      },
      {
        type: 'info',
        content:
          'Toàn bộ kết nối truyền nhận trên trang web đều được mã hóa theo chuẩn SSL/TLS 256-bit. Dữ liệu chứng từ tài chính và giao dịch B2B được lưu trữ tại trung tâm dữ liệu đạt chuẩn Tier III với hệ thống mã hóa AES-256.',
      },
    ],
  },
  {
    id: 'quyen-nguoi-dung',
    num: '06',
    title: 'Quyền của người dùng & Đối tác',
    shortTitle: 'Quyền người dùng',
    iconName: 'user-check',
    description: 'Quyền kiểm tra, chỉnh sửa, yêu cầu trích xuất hoặc xóa bỏ dữ liệu.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Doanh nghiệp và đối tác có đầy đủ các quyền hợp pháp đối với dữ liệu cá nhân & thông tin giao dịch của mình:',
      },
      {
        type: 'list',
        content: [
          'Quyền truy cập & Kiểm tra: Yêu cầu cung cấp bản sao dữ liệu doanh nghiệp đang được lưu trữ trên hệ thống.',
          'Quyền đính chính: Yêu cầu cập nhật thông tin người đại diện, số điện thoại hoặc địa chỉ nhận thông báo giao dịch.',
          'Quyền hủy bỏ & Rút lại đồng ý: Yêu cầu ngừng nhận các bản tin thị trường nông sản hoặc yêu cầu xóa dữ liệu sau khi kết thúc hợp đồng.',
        ],
      },
    ],
  },
  {
    id: 'cookie-tracking',
    num: '07',
    title: 'Chính sách Cookie & Công cụ theo dõi',
    shortTitle: 'Chính sách Cookie',
    iconName: 'cookie',
    description: 'Tối ưu trải nghiệm duyệt web và phân tích lưu lượng truy cập an toàn.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Website của chúng tôi sử dụng Cookie và các công cụ phân tích để ghi nhớ tùy chọn ngôn ngữ, cải thiện tốc độ tải trang và phân tích lưu lượng truy cập nhằm nâng cao trải nghiệm đối tác B2B.',
      },
      {
        type: 'paragraph',
        content:
          'Bạn hoàn toàn có thể chủ động cài đặt trình duyệt để từ chối Cookie hoặc nhận cảnh báo trước khi Cookie được gửi. Tuy nhiên, việc tắt Cookie có thể làm hạn chế một số tính năng tương tác báo giá trực tuyến.',
      },
    ],
  },
  {
    id: 'thay-doi-chinh-sach',
    num: '08',
    title: 'Thay đổi chính sách & Liên hệ DPO',
    shortTitle: 'Cập nhật & Liên hệ',
    iconName: 'file-text',
    description: 'Quy trình cập nhật điều khoản bảo mật và thông tin bộ phận an toàn dữ liệu.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Chính sách bảo mật này có thể được cập nhật định kỳ để phản ánh sự thay đổi trong hoạt động kinh doanh hoặc quy định pháp luật hiện hành. Ngày sửa đổi gần nhất sẽ luôn được ghi rõ ở đầu văn bản.',
      },
      {
        type: 'success',
        content:
          'Mọi thắc mắc liên quan đến chính sách bảo mật hoặc yêu cầu hỗ trợ về dữ liệu cá nhân, vui lòng liên hệ Bộ phận Bảo vệ Dữ liệu (DPO) của Human Agri Global qua email: dpo@humanagri.com hoặc hotline: +84 123 456 789.',
      },
    ],
  },
]
