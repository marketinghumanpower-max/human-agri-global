import type { CategoryOption, NewsArticle } from '../types/news'

export const NEWS_CATEGORIES: CategoryOption[] = [
  { id: 'ALL', labelKey: 'catAll', labelVi: 'Tất cả bài viết', labelEn: 'All Articles' },
  { id: 'COMPANY', labelKey: 'catCompany', labelVi: 'Tin công ty', labelEn: 'Company News' },
  { id: 'MARKET', labelKey: 'catMarket', labelVi: 'Thị trường', labelEn: 'Market Insights' },
  { id: 'AGRICULTURE', labelKey: 'catAgri', labelVi: 'Nông nghiệp', labelEn: 'Agriculture' },
  { id: 'IMPORT_EXPORT', labelKey: 'catTrade', labelVi: 'Xuất nhập khẩu', labelEn: 'Trade & Logistics' },
  { id: 'PRODUCTS', labelKey: 'catProducts', labelVi: 'Sản phẩm', labelEn: 'Products' },
]

export interface MarketTickerItem {
  commodity: string
  price: string
  unit: string
  change: string
  isPositive: boolean
}

export const MARKET_TICKER_DATA: MarketTickerItem[] = [
  { commodity: 'Cà phê Robusta', price: '$4,120', unit: 'tấn', change: '+2.4%', isPositive: true },
  { commodity: 'Hồ tiêu đen 550g/l', price: '$6,850', unit: 'tấn', change: '+1.8%', isPositive: true },
  { commodity: 'Quế thanh hữu cơ', price: '$3,480', unit: 'tấn', change: '+0.9%', isPositive: true },
  { commodity: 'Hạt điều W320', price: '$7,250', unit: 'tấn', change: '-0.5%', isPositive: false },
  { commodity: 'Hoa hồi sấy khô', price: '$8,100', unit: 'tấn', change: '+3.1%', isPositive: true },
]

export const TRENDING_ARTICLES: { id: string; title: string; views: string; category: string }[] = [
  { id: 'art-1', title: 'Phân Tích Biến Động Giá Nông Sản Trong Quý 3', views: '4.2k lượt đọc', category: 'Thị trường' },
  { id: 'art-3', title: 'Cập Nhật Các Quy Định Mới Của Châu Âu Về Nhập Khẩu (EUDR)', views: '3.8k lượt đọc', category: 'Xuất nhập khẩu' },
  { id: 'art-5', title: 'Giới Thiệu Dòng Sản Phẩm Cà Phê Đặc Sản Mới SCA 85+', views: '3.1k lượt đọc', category: 'Sản phẩm' },
  { id: 'art-2', title: 'Áp Dụng Công Nghệ AI Trong Canh Tác Bền Vững', views: '2.7k lượt đọc', category: 'Nông nghiệp' },
]

export const DOWNLOADABLE_REPORTS = [
  {
    id: 'rep-1',
    title: 'Báo Cáo Nông Sản B2B Quý 3/2024',
    format: 'PDF • 4.5 MB',
    desc: 'Tổng quan chuỗi cung ứng, biến động giá cả và dự báo xu hướng Quý 4.',
  },
  {
    id: 'rep-2',
    title: 'Cẩm Nang Tuân Thủ Quy Định EUDR 2024',
    format: 'PDF • 2.8 MB',
    desc: 'Hướng dẫn chuẩn bị hồ sơ bản đồ GIS truy xuất nguồn gốc nông sản sang EU.',
  },
]

export const FEATURED_ARTICLE: NewsArticle = {
  id: 'featured-1',
  slug: 'human-agri-global-mo-rong-doi-tac-chien-luoc-chau-a',
  title: 'Human Agri Global Mở Rộng Đối Tác Chiến Lược Tại Khu Vực Châu Á',
  titleEn: 'Human Agri Global Expands Strategic Partnerships Across Asia',
  excerpt:
    'Sự hợp tác mới nhất đánh dấu một bước tiến quan trọng trong việc xây dựng chuỗi cung ứng nông sản bền vững, đáp ứng các tiêu chuẩn khắt khe của thị trường quốc tế và củng cố vị thế của Human Agri Global.',
  excerptEn:
    'The strategic collaboration marks a major milestone in establishing a resilient agricultural supply chain, meeting rigorous global standards and bolstering Human Agri Global position.',
  content: [
    'Nhằm nâng cao năng lực xuất khẩu và đáp ứng nguồn cung nông sản tiêu chuẩn cao cho các thị trường năng động tại Châu Á, Human Agri Global vừa ký kết thỏa thuận hợp tác chiến lược toàn diện với các đối tác logistics và phân phối hàng đầu tại Đông Nam Á và Đông Bắc Á.',
    'Thông qua thỏa thuận hợp tác này, chúng tôi nâng cấp hạ tầng bảo quản lạnh (Cold Chain System), ứng dụng công nghệ giám sát nguồn gốc xuất xứ Blockchain, giúp mọi lô hàng nông sản (cà phê, hồ tiêu, quế, hoa hồi, hạt điều) từ Việt Nam đều giữ trọn chất lượng hảo hạng khi tới tay đối tác quốc tế.',
    'Tổng giám đốc điều hành chia sẻ: "Định hướng phát triển bền vững cùng trách nhiệm xã hội là cốt lõi trong mọi hoạt động của Human Agri Global. Việc mở rộng thị trường đi đôi với hỗ trợ sinh kế và quy trình canh tác đạt chuẩn GlobalGAP cho bà con nông dân địa phương."'
  ],
  category: 'COMPANY',
  categoryLabelVi: 'TIN CÔNG TY',
  categoryLabelEn: 'COMPANY NEWS',
  date: '12 Tháng 10, 2024',
  dateEn: 'Oct 12, 2024',
  readTime: '5 phút đọc',
  imageUrl:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop',
  imageAlt: 'Nông nghiệp bền vững Human Agri Global',
  featured: true,
  author: {
    name: 'Ban Truyền Thông',
    role: 'Human Agri Global Corporate',
  },
  tags: ['Hợp tác chiến lược', 'Xuất khẩu nông sản', 'Châu Á', 'Chuỗi cung ứng']
}

export const ARTICLES_LIST: NewsArticle[] = [
  {
    id: 'art-1',
    slug: 'phan-tich-bien-dong-gia-nong-san-quy-3',
    title: 'Phân Tích Biến Động Giá Nông Sản Trong Quý 3',
    titleEn: 'Analysis of Agricultural Price Fluctuations in Q3',
    excerpt:
      'Báo cáo chi tiết về những thay đổi đáng chú ý trên thị trường nông sản toàn cầu và tác động đến các nhà xuất khẩu.',
    excerptEn:
      'Detailed report on key shifts in global agricultural commodities and their impact on international exporters.',
    content: [
      'Thị trường nông sản quốc tế trong Quý 3 vừa qua ghi nhận sự biến động mạnh do ảnh hưởng của biến đổi khí hậu và nhu cầu tiêu thụ gia tăng tại các thị trường phát triển.',
      'Đặc biệt các sản phẩm gia vị chủ lực như hồ tiêu, quế và hạt điều ghi nhận mức tăng trưởng nhu cầu ổn định từ các đối tác Châu Âu và Bắc Mỹ nhờ xu hướng tiêu dùng thực phẩm hữu cơ và nguyên bản.',
      'Human Agri Global đã chủ động dự báo thị trường, duy trì nguồn cung ổn định và tối ưu giá bán hợp lý nhằm bảo vệ lợi ích tối đa cho khách hàng B2B.'
    ],
    category: 'MARKET',
    categoryLabelVi: 'THỊ TRƯỜNG',
    categoryLabelEn: 'MARKET',
    date: '05 Tháng 10, 2024',
    dateEn: 'Oct 05, 2024',
    readTime: '4 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1595838761294-8bf1f855d4aa?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Phân tích biến động giá nông sản',
    tags: ['Thị trường', 'Giá nông sản', 'Phân tích Quý 3']
  },
  {
    id: 'art-2',
    slug: 'ap-dung-cong-nghe-moi-trong-canh-tac-ben-vung',
    title: 'Áp Dụng Công Nghệ Mới Trong Canh Tác Bền Vững',
    titleEn: 'Adopting Smart Agritech for Sustainable Farming',
    excerpt:
      'Làm thế nào công nghệ cảm biến và AI đang giúp tối ưu hóa năng suất trong khi bảo vệ tài nguyên đất và nước.',
    excerptEn:
      'How IoT sensors and AI optimization boost yield while protecting soil health and water resources.',
    content: [
      'Chuyển đổi số trong nông nghiệp là chìa khóa mở ra sự phát triển lâu dài. Việc triển khai các cảm biến độ ẩm đất và dự báo thời tiết bằng AI giúp giảm 30% lượng nước tưới tiêu và phân bón dư thừa.',
      'Human Agri Global đồng hành cùng các hợp tác xã nông dân để thử nghiệm mô hình canh tác thông minh, đưa khoa học kỹ thuật vào từng khâu gieo trồng và thu hoạch.',
      'Sản phẩm thu được không chỉ có hàm lượng dinh dưỡng cao mà còn đảm bảo không tồn dư hóa chất bảo vệ thực vật.'
    ],
    category: 'AGRICULTURE',
    categoryLabelVi: 'NÔNG NGHIỆP',
    categoryLabelEn: 'AGRICULTURE',
    date: '28 Tháng 9, 2024',
    dateEn: 'Sep 28, 2024',
    readTime: '6 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Nông nghiệp công nghệ cao',
    tags: ['Agritech', 'IoT', 'Bền vững']
  },
  {
    id: 'art-3',
    slug: 'cap-nhat-quy-dinh-moi-cua-chau-au-ve-nhap-khau',
    title: 'Cập Nhật Các Quy Định Mới Của Châu Âu Về Nhập Khẩu',
    titleEn: 'Updated EU Regulations on Agricultural Imports',
    excerpt:
      'Những điều kiện tiên quyết mới mà các doanh nghiệp xuất khẩu nông sản cần nắm rõ để thâm nhập thị trường EU.',
    excerptEn:
      'Key compliance requirements export enterprises must satisfy to enter EU high-value markets.',
    content: [
      'Liên minh Châu Âu (EU) vừa đưa ra các tiêu chí khắt khe hơn về chứng nhận không phá rừng (EUDR) cũng như giới hạn tồn dư hóa chất (MRLs) đối với các mặt hàng nông sản nhập khẩu.',
      'Human Agri Global đã sẵn sàng 100% hồ sơ truy xuất nguồn gốc địa lý (GIS mapping) cho toàn bộ vùng nguyên liệu cà phê và gia vị xuất khẩu.',
      'Chúng tôi tư vấn và hỗ trợ các đối tác trong chuỗi hoàn thiện thủ tục pháp lý nhanh chóng và minh bạch.'
    ],
    category: 'IMPORT_EXPORT',
    categoryLabelVi: 'XUẤT NHẬP KHẨU',
    categoryLabelEn: 'TRADE',
    date: '15 Tháng 9, 2024',
    dateEn: 'Sep 15, 2024',
    readTime: '5 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Xuất nhập khẩu Châu Âu EUDR',
    tags: ['EUDR', 'Xuất khẩu EU', 'Quy định pháp lý']
  },
  {
    id: 'art-4',
    slug: 'khoi-dong-chuong-trinh-dao-tao-nong-dan-dia-phuong',
    title: 'Khởi Động Chương Trình Đào Tạo Nông Dân Địa Phương',
    titleEn: 'Empowering Local Farmers Training Initiative',
    excerpt:
      'Dự án hỗ trợ nông dân cải thiện kỹ thuật canh tác nhằm nâng cao chất lượng sản phẩm đáp ứng tiêu chuẩn xuất khẩu.',
    excerptEn:
      'Empowering local growers with advanced organic farming techniques to produce premium export goods.',
    content: [
      'Chương trình hợp tác "Khát Vọng Nông Nông Bền Vững" được kích hoạt tại Tây Nguyên và Duyên hải Miền Trung với sự tham gia của hơn 500 hộ gia đình nông dân.',
      'Các chuyên gia nông học hàng đầu tổ chức lớp tập huấn trực tiếp về ủ phân hữu cơ, kỹ thuật thu hái quả chín 100% và bảo quản sau thu hoạch.',
      'Dự án cam kết bao tiêu sản phẩm đầu ra với mức giá ưu đãi hơn thị trường 15-20% cho các hộ tuân thủ quy trình chuẩn.'
    ],
    category: 'COMPANY',
    categoryLabelVi: 'TIN CÔNG TY',
    categoryLabelEn: 'COMPANY NEWS',
    date: '02 Tháng 9, 2024',
    dateEn: 'Sep 02, 2024',
    readTime: '4 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Đào tạo nông dân địa phương',
    tags: ['Đào tạo', 'Hỗ trợ cộng đồng', 'Nông dân']
  },
  {
    id: 'art-5',
    slug: 'gioi-thieu-dong-san-pham-ca-phe-dac-san-moi',
    title: 'Giới Thiệu Dòng Sản Phẩm Cà Phê Đặc Sản Mới',
    titleEn: 'Launching Premium Specialty Coffee Collection',
    excerpt:
      'Hương vị nguyên bản từ những vùng trồng cà phê danh tiếng nhất, được chọn lọc và chế biến theo quy trình khép kín.',
    excerptEn:
      'Authentic notes from world-renowned terroirs, carefully processed with closed-loop precision.',
    content: [
      'Human Agri Global tự hào mắt bộ sưu tập Cà Phê Đặc Sản Arabica & Robusta Fine Grade được tuyển chọn thủ công từ vùng cao nguyên Cầu Đất và Lâm Đồng.',
      'Hạt cà phê được sơ chế theo phương pháp Natural Honey & Anaerobic Fermentation mang đến tầng hương hoa trái nhiệt đới quyến rũ và hậu vị ngọt sâu.',
      'Sản phẩm đạt điểm cupping từ 85+ theo tiêu chuẩn SCA, phục vụ các nhà rang xay & chuỗi cafe cao cấp trên thế giới.'
    ],
    category: 'PRODUCTS',
    categoryLabelVi: 'SẢN PHẨM',
    categoryLabelEn: 'PRODUCTS',
    date: '20 Tháng 8, 2024',
    dateEn: 'Aug 20, 2024',
    readTime: '3 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Cà phê đặc sản Fine Robusta',
    tags: ['Cà phê đặc sản', 'SCA 85+', 'Arabica']
  },
  {
    id: 'art-6',
    slug: 'chung-nhan-huu-co-quoc-te-cho-vung-nguyen-lieu',
    title: 'Chứng Nhận Hữu Cơ Quốc Tế Cho Vùng Nguyên Liệu',
    titleEn: 'Securing International Organic Certifications',
    excerpt:
      'Cột mốc quan trọng khẳng định cam kết về chất lượng và sự an toàn của các sản phẩm Human Agri Global trên toàn cầu.',
    excerptEn:
      'Key milestone validating zero-chemical quality and supreme safety of Human Agri Global offerings.',
    content: [
      'Sau hơn 3 năm kiểm định nghiêm ngặt, vùng nguyên liệu hồ tiêu và quế hữu cơ của chúng tôi đã chính thức đạt chứng nhận USDA Organic (Mỹ) và EU Organic (Châu Âu).',
      'Đại diện tổ chức Control Union đánh giá cao quy trình kiểm soát sinh học tự nhiên và sự minh bạch trong hồ sơ nhật ký đồng ruộng.',
      'Chứng nhận hữu cơ này là chìa khóa giúp nông sản Human Agri Global tự tin mở rộng thị phần tại các kênh siêu thị sinh thái cao cấp tại Bắc Mỹ và Châu Âu.'
    ],
    category: 'AGRICULTURE',
    categoryLabelVi: 'NÔNG NGHIỆP',
    categoryLabelEn: 'AGRICULTURE',
    date: '10 Tháng 8, 2024',
    dateEn: 'Aug 10, 2024',
    readTime: '5 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Chứng nhận hữu cơ USDA EU Organic',
    tags: ['USDA Organic', 'EU Organic', 'Nông nghiệp sạch']
  },
  {
    id: 'art-7',
    slug: 'giai-phap-bao-quan-cold-chain-cho-nong-san-xuat-khau',
    title: 'Giải Pháp Bảo Quản Lạnh Cold Chain Tiên Tiến Cho Nông Sản',
    titleEn: 'Advanced Cold Chain Solutions for Agricultural Exports',
    excerpt:
      'Hạ tầng kho lạnh thông minh và kiểm soát nhiệt độ thời gian thực giúp bảo vệ độ tươi ngon của nông sản trên hành trình xuyên lục địa.',
    excerptEn:
      'Smart cold storage infrastructure and real-time thermal monitoring preserving agrarian freshness globally.',
    content: [
      'Bảo quản sau thu hoạch là mắt xích quan trọng nhất quyết định đến 40% giá trị thương phẩm của nông sản xuất khẩu.',
      'Human Agri Global đã đầu tư hệ thống kho lạnh kiểm soát khí quyển tự động (CA Storage), kiểm soát chính xác nồng độ O2, CO2 và độ ẩm.',
      'Nhờ đó, trái cây và gia vị sấy khô đạt tỷ lệ tổn thất dưới 1.5% trong suốt quá trình vận chuyển đường biển kéo dài 30 ngày.'
    ],
    category: 'IMPORT_EXPORT',
    categoryLabelVi: 'XUẤT NHẬP KHẨU',
    categoryLabelEn: 'TRADE',
    date: '01 Tháng 8, 2024',
    dateEn: 'Aug 01, 2024',
    readTime: '4 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Giải pháp kho lạnh Cold Chain',
    tags: ['Cold Chain', 'Kho lạnh', 'Logistics']
  },
  {
    id: 'art-8',
    slug: 'xu-huong-tieu-dung-gia-vi-huu-co-tai-bac-my',
    title: 'Xu Hướng Tiêu Dùng Gia Vị Hữu Cơ Tại Thị Trường Bắc Mỹ',
    titleEn: 'Organic Spice Consumption Trends in North America',
    excerpt:
      'Nhu cầu hồ tiêu, quế thanh và hoa hồi chế biến sâu gia tăng mạnh mẽ trong các chuỗi nhà hàng và siêu thị cao cấp.',
    excerptEn:
      'Surging demand for value-added organic pepper, cinnamon, and star anise in North American retail channels.',
    content: [
      'Theo nghiên cứu mới nhất từ Mỹ, hơn 65% người tiêu dùng sẵn sàng trả mức giá cao hơn cho các sản phẩm gia vị có chứng nhận hữu cơ và thương mại công bằng (Fairtrade).',
      'Human Agri Global nắm bắt xu thế này bằng cách cung cấp dòng sản phẩm quế cắt cuộn nghiền mịn, hồ tiêu tiệt trùng bằng hơi nước (Steam Sterilized).',
      'Sản phẩm đáp ứng hoàn toàn tiêu chuẩn kiểm dịch khắt khe của FDA và ASTA.'
    ],
    category: 'MARKET',
    categoryLabelVi: 'THỊ TRƯỜNG',
    categoryLabelEn: 'MARKET',
    date: '25 Tháng 7, 2024',
    dateEn: 'Jul 25, 2024',
    readTime: '5 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1509358217973-885695e43e2e?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Gia vị hữu cơ xuất khẩu',
    tags: ['Bắc Mỹ', 'Gia vị hữu cơ', 'FDA']
  },
  {
    id: 'art-9',
    slug: 'chuyen-doi-xanh-chuoi-cung-ung-nong-nghiep-globalgap',
    title: 'Chuyển Đổi Xanh Chuỗi Cung Ứng Nông Nghiệp Chuẩn GlobalGAP',
    titleEn: 'Green Transitioning GlobalGAP Agricultural Value Chain',
    excerpt:
      'Xây dựng hành lang xanh từ vùng trồng đến cảng xuất khẩu, giảm bớt phát thải carbon trong toàn bộ quy trình sản xuất.',
    excerptEn:
      'Establishing green corridors from farms to export ports, significantly reducing carbon emissions.',
    content: [
      'Cam kết trung hòa carbon (Net Zero) đến năm 2040 là kim chỉ nam cho các dự án mở rộng vùng trồng của Human Agri Global.',
      'Chúng tôi đang triển khai dán nhãn carbon footprint trên từng bao bì sản phẩm, giúp đối tác nhập khẩu dễ dàng kê khai báo cáo bền vững ESG.',
      'Sự đổi mới này nhận được sự đánh giá rất cao từ các tập đoàn chế biến thực phẩm hàng đầu Châu Âu.'
    ],
    category: 'AGRICULTURE',
    categoryLabelVi: 'NÔNG NGHIỆP',
    categoryLabelEn: 'AGRICULTURE',
    date: '18 Tháng 7, 2024',
    dateEn: 'Jul 18, 2024',
    readTime: '6 phút đọc',
    imageUrl:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Chuyển đổi xanh nông nghiệp GlobalGAP',
    tags: ['GlobalGAP', 'Net Zero', 'ESG']
  }
]
