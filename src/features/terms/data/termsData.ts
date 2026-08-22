import type { TermsSection } from '../types/terms'

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'quy-dinh-chung',
    num: '01',
    title: 'Quy định chung',
    shortTitle: 'Quy định chung',
    iconName: 'gavel',
    description: 'Chấp nhận điều khoản và phạm vi áp dụng khi sử dụng nền tảng Agri Global.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Chào mừng bạn đến với trang web chính thức của Agri Global (Human Agri Global). Bằng việc truy cập, duyệt hoặc sử dụng trang web này, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý bị ràng buộc bởi các điều khoản sử dụng này và tuân thủ tất cả các luật và quy định hiện hành liên quan đến thương mại nông sản quốc tế.',
      },
      {
        type: 'paragraph',
        content:
          'Nếu bạn không đồng ý với bất kỳ điều khoản nào trong đây, vui lòng chấm dứt việc truy cập và sử dụng trang web của chúng tôi ngay lập tức.',
      },
      {
        type: 'info',
        content:
          'Agri Global có quyền chỉnh sửa, bổ sung hoặc loại bỏ bất kỳ phần nào của Điều khoản sử dụng này vào bất kỳ lúc nào mà không cần thông báo trước. Các thay đổi sẽ có hiệu lực ngay khi được đăng tải trên website.',
      },
    ],
  },
  {
    id: 'su-dung-website',
    num: '02',
    title: 'Sử dụng website & Quy tắc B2B',
    shortTitle: 'Sử dụng website',
    iconName: 'screen_search_desktop',
    description: 'Quy định về việc tra cứu thông tin, hỏi báo giá và giao dịch B2B.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Trang web này và toàn bộ nội dung của nó được cung cấp nhằm mục đích cung cấp thông tin sản phẩm nông sản xuất khẩu, năng lực chuỗi cung ứng và giao dịch thương mại doanh nghiệp (B2B). Khi khai thác nền tảng, bạn cam kết tuân thủ các nguyên tắc sau:',
      },
      {
        type: 'list',
        content: [
          'Không sử dụng thông tin trên trang web cho bất kỳ mục đích bất hợp pháp, xâm phạm quyền lợi hợp pháp của bên thứ ba hoặc vi phạm pháp luật hiện hành.',
          'Không thực hiện bất kỳ hành vi nào gây áp lực quá tải hoặc xâm nhập trái phép vào hệ thống máy chủ, cơ sở dữ liệu và hạ tầng công nghệ của Agri Global.',
          'Không tự ý can thiệp, phát tán virus, mã độc hoặc sử dụng các công cụ thu thập dữ liệu tự động (crawlers, bots) mà không có sự đồng ý bằng văn bản.',
          'Cung cấp thông tin doanh nghiệp chính xác khi gửi yêu cầu tư vấn, báo giá hàng mẫu hoặc thiết lập hợp đồng cung ứng.',
        ],
      },
    ],
  },
  {
    id: 'quyen-so-huu',
    num: '03',
    title: 'Quyền sở hữu trí tuệ',
    shortTitle: 'Quyền sở hữu trí tuệ',
    iconName: 'copyright',
    description: 'Bảo hộ bản quyền logo, hình ảnh, tài liệu báo cáo & nhãn hiệu.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Toàn bộ tài nguyên trên website này bao gồm văn bản, thiết kế đồ họa, biểu trưng logo, hình ảnh nông sản, tài liệu chứng nhận chất lượng (ISO, HACCP, EUDR), cấu trúc mã nguồn và giao diện người dùng đều thuộc quyền sở hữu trí tuệ độc quyền của Agri Global hoặc được cấp phép hợp pháp.',
      },
      {
        type: 'warning',
        content:
          'Mọi hành vi sao chép, phân phối, trích dẫn hoặc tái sử dụng nội dung thương hiệu cho mục đích thương mại riêng mà không có sự chấp thuận rõ ràng bằng văn bản từ đại diện Agri Global đều là vi phạm bản quyền nghiêm trọng.',
      },
    ],
  },
  {
    id: 'gioi-han',
    num: '04',
    title: 'Giới hạn trách nhiệm pháp lý',
    shortTitle: 'Giới hạn trách nhiệm',
    iconName: 'verified_user',
    description: 'Cam kết tính chính xác thông tin và phạm vi miễn trừ trách nhiệm.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Agri Global nỗ lực đảm bảo thông tin chi tiết kỹ thuật sản phẩm, bảng quy cách tiêu chuẩn xuất khẩu và dữ liệu thị trường được cập nhật chính xác nhất.',
      },
      {
        type: 'paragraph',
        content:
          'Tuy nhiên, thông tin giá cả nông sản trên thị trường quốc tế có thể biến động theo thời điểm. Các thông số trên website chỉ mang tính chất tham khảo chung. Giá bán chính thức và cam kết cung ứng sẽ được xác nhận cụ thể thông qua hợp đồng thương mại chính thức (Sales Contract/Proforma Invoice).',
      },
      {
        type: 'paragraph',
        content:
          'Agri Global không chịu trách nhiệm đối với bất kỳ thiệt hại trực tiếp hoặc gián tiếp nào phát sinh từ việc sử dụng hoặc không thể sử dụng trang web do sự cố mạng ngoài tầm kiểm soát.',
      },
    ],
  },
  {
    id: 'lien-ket',
    num: '05',
    title: 'Liên kết bên thứ ba',
    shortTitle: 'Liên kết bên thứ ba',
    iconName: 'link',
    description: 'Liên kết tới các đối tác logistics, phòng thử nghiệm nghiệm thu & chứng nhận.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Website có thể chứa các liên kết đến trang web của các tổ chức kiểm định độc lập (SGS, Eurofins...), đối tác logistics hàng hải hoặc các cơ quan quản lý xuất nhập khẩu nhằm mục đích tham chiếu tiện lợi cho đối tác.',
      },
      {
        type: 'paragraph',
        content:
          'Agri Global không kiểm soát nội dung hay chính sách bảo mật của các trang web bên thứ ba đó và không chịu trách nhiệm cho bất kỳ rủi ro nào khi bạn truy cập các liên kết ngoại bộ.',
      },
    ],
  },
  {
    id: 'thay-doi',
    num: '06',
    title: 'Thay đổi điều khoản dịch vụ',
    shortTitle: 'Thay đổi điều khoản',
    iconName: 'published_with_changes',
    description: 'Cập nhật phiên bản chính sách mới nhất và hiệu lực điều khoản.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Chúng tôi có thể cập nhật Điều khoản sử dụng này định kỳ để phản ánh các thay đổi trong quy định pháp lý thương mại nông sản xuất khẩu hoặc cập nhật tính năng dịch vụ B2B.',
      },
      {
        type: 'info',
        content:
          'Phiên bản cập nhật sẽ ghi rõ ngày chỉnh sửa gần nhất. Việc bạn tiếp tục duy trì giao dịch hoặc truy cập website sau mốc thời gian cập nhật đồng nghĩa với sự đồng ý chấp nhận các nội dung đã sửa đổi.',
      },
    ],
  },
  {
    id: 'luat',
    num: '07',
    title: 'Luật áp dụng & Giải quyết tranh chấp',
    shortTitle: 'Luật áp dụng',
    iconName: 'balance',
    description: 'Thẩm quyền tài phán và cơ chế hòa giải thương mại.',
    subsections: [
      {
        type: 'paragraph',
        content:
          'Các Điều khoản sử dụng này được điều chỉnh, giải thích và thực thi theo pháp luật của Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam và các công ước quốc tế về thương mại hàng hóa (CISG) mà Việt Nam là thành viên.',
      },
      {
        type: 'paragraph',
        content:
          'Mọi tranh chấp phát sinh từ hoặc liên quan đến việc sử dụng website sẽ trước hết được giải quyết thông qua thương lượng hòa giải thiện chí. Trường hợp không thể đạt được thỏa thuận, tranh chấp sẽ được trình lên Trung tâm Trọng tài Quốc tế Việt Nam (VIAC) hoặc Tòa án có thẩm quyền tại TP. Hồ Chí Minh.',
      },
    ],
  },
]
