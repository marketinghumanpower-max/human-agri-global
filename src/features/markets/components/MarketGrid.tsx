import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MarketItem, MarketRegionId, MarketRegionFilter } from '../types'
import { MarketCard3DTilt } from './3d/MarketCard3DTilt'
import { Search, X, CheckCircle, MapPin, Award } from 'lucide-react'

const MARKET_ITEMS: MarketItem[] = [
  {
    id: 'asia',
    regionId: 'asia',
    regionName: 'Châu Á',
    tagline: 'Châu Á • Thị trường cốt lõi',
    title: 'Thị trường cốt lõi',
    description: 'Thị trường cốt lõi với sự tương đồng về văn hóa ẩm thực, nơi sản phẩm tươi sống và chế biến sâu của chúng tôi chiếm lĩnh lòng tin tuyệt đối.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQrpDEopZAX_H6EjecFn9mMJBfWU_6BC3YlhpEJKYMY-xaJdYi0T7mbRl0Jg9U_sYkTURgLuCfcLq9-jaHEchIin9XaY21ExghSs27Kx5vqEGBcOQ_v1KKRAEMGnAyT9-1BBTJHaUEQdoYeZ1bpRswgVuhBcg4jZyneCNI1rEHdTfSYFDpy9l7Cj0BOpRmfmGNOXtXEsnKjzu_dxL8PhGk1nRPUZXBgyqy1KyWwReR8ZDPxvAwy5wU',
    imageAlt: 'High-end Asian produce market scene',
    standards: ['GlobalGAP', 'HACCP', 'ISO 22000'],
    exportProducts: ['Xoài sấy dẻo', 'Thanh long ruột đỏ', 'Hạt điều rang muối', 'Tiêu Phú Quốc'],
    annualVolume: '12,500 Tấn/năm',
    growthRate: '+18.5%',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    keyPartners: ['Nhật Bản (Tokyo, Osaka)', 'Hàn Quốc (Seoul, Busan)', 'Singapore (Changi Hub)'],
    featured: true,
  },
  {
    id: 'europe',
    regionId: 'europe',
    regionName: 'Châu Âu',
    tagline: 'Châu Âu • Tiêu chuẩn khắt khe',
    title: 'Tiêu chuẩn khắt khe',
    description: 'Đáp ứng tiêu chuẩn GlobalGAP và Eurofins khắt khe nhất, mang hương vị nhiệt đới tinh tế đến bàn ăn của giới mộ điệu phương Tây.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATJzLficm8r-Rd234hGx4RwXsnKAGB20QQerZpxLwFVRM6vMjJ9hTQMqn91qHAJFDgCnVq-E3H4fmnUS4os75wvadohjLd_kzjuo5I18gqenmQGLj1yEPTpp2foRXsaMoewl_8UgzCC92YBLN88Au7aOV25JKZHoot39Ew9GegrhcpTOnWVcr6kp9QwzkW-cvqxt09PEu2C4CKe2bTpy15-o26Nabyw4lDM6WCHml2iYkxmDjforK3',
    imageAlt: 'Sophisticated European fine dining agricultural ingredients',
    standards: ['Eurofins Verified', 'GlobalGAP', 'Bio Organic'],
    exportProducts: ['Cà phê Arabica Cầu Đất', 'Trà Oolong Bảo Lộc', 'Quế Thanh', 'Hồi Lạng Sơn'],
    annualVolume: '8,200 Tấn/năm',
    growthRate: '+24.2%',
    coordinates: { lat: 51.9244, lng: 4.4777 },
    keyPartners: ['Đức (Hamburg, Frankfurt)', 'Hà Lan (Rotterdam Port)', 'Pháp (Marseille)'],
    featured: true,
  },
  {
    id: 'north-america',
    regionId: 'north-america',
    regionName: 'Bắc Mỹ',
    tagline: 'Bắc Mỹ • Mở rộng dấu ấn',
    title: 'Mở rộng dấu ấn',
    description: 'Mở rộng dấu ấn tại các chuỗi siêu thị cao cấp, cung cấp nguồn nguyên liệu hữu cơ dồi dào cho ngành công nghiệp thực phẩm sôi động.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnlxei3P1UJzN9YjxvekTuB5OT-FGmA84sUI_Tho90_G103pP4NuBZBAbkNGnEPQ2YFR0N1zhDQtN3X9NK7cLghfK1WYwe55qM5yyk1CvTM05QP8JxLyx8o0Nyc0U2mLnurug5AInhHpivQ02p4V0Zxxex7yFIq3GTo72ngbZ0ZeLOk-l0SiFUWQzdC6WBIaOrObeCCcYhE7AWGotGbmRinYJ_qGNzlMJ6snnJll0n4HLIXxmNamV1',
    imageAlt: 'Advanced sustainable farm in North America',
    standards: ['FDA Registered', 'USDA Organic', 'SQF Certified'],
    exportProducts: ['Hạt điều nguyên hạt', 'Tiêu sấy đông khô', 'Cà phê Robusta Honey', 'Trái cây sấy lạnh'],
    annualVolume: '15,400 Tấn/năm',
    growthRate: '+31.0%',
    coordinates: { lat: 36.7783, lng: -119.4179 },
    keyPartners: ['Mỹ (Los Angeles, New York)', 'Canada (Vancouver, Toronto)'],
    featured: true,
  },
  {
    id: 'middle-east',
    regionId: 'middle-east',
    regionName: 'Trung Đông',
    tagline: 'Trung Đông • Thị trường tiềm năng',
    title: 'Thương mại đột phá',
    description: 'Cung cấp các dòng sản phẩm gia vị thô và trái cây nhiệt đới đạt chứng nhận Halal, kết nối chuỗi cung ứng lạnh trực tiếp qua các cảng biển lớn.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Middle East spice trade market scene',
    standards: ['Halal Certified', 'ISO 22000', 'Cold-chain 100%'],
    exportProducts: ['Tiêu hạt xuất khẩu', 'Quế vụn cao cấp', 'Trà đen sấy', 'Măng khô'],
    annualVolume: '6,800 Tấn/năm',
    growthRate: '+15.8%',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    keyPartners: ['UAE (Dubai Port)', 'Qatar (Doha)', 'Saudi Arabia (Jeddah)'],
    featured: false,
  }
]

const REGION_FILTERS: MarketRegionFilter[] = [
  { id: 'all', name: 'Tất cả khu vực', count: 4 },
  { id: 'asia', name: 'Châu Á', count: 1 },
  { id: 'europe', name: 'Châu Âu', count: 1 },
  { id: 'north-america', name: 'Bắc Mỹ', count: 1 },
  { id: 'middle-east', name: 'Trung Đông', count: 1 },
]

export const MarketGrid: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<MarketRegionId>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeModalItem, setActiveModalItem] = useState<MarketItem | null>(null)

  const filteredItems = MARKET_ITEMS.filter((item) => {
    const matchesRegion = selectedRegion === 'all' || item.regionId === selectedRegion
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.regionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.exportProducts.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesRegion && matchesSearch
  })

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-700 block mb-2">
              Mạng Lưới Phân Phối
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Khám phá các khu vực thị trường trọng điểm
            </h2>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm thị trường, nông sản..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {REGION_FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedRegion(filter.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                selectedRegion === filter.id
                  ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20 scale-105'
                  : 'bg-slate-100 text-gray-600 hover:bg-emerald-50 hover:text-emerald-800'
              }`}
            >
              <span>{filter.name}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  selectedRegion === filter.id ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        {/* Market Grid Cards Container */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <MarketCard3DTilt
                key={item.id}
                item={item}
                delay={idx}
                onExplore={(item) => setActiveModalItem(item)}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-slate-50 rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-semibold mb-2">Không tìm thấy thị trường phù hợp</p>
            <button
              onClick={() => {
                setSelectedRegion('all')
                setSearchQuery('')
              }}
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        )}
      </div>

      {/* Quick View Detail Modal */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveModalItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative overflow-hidden border border-gray-100 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-gray-200 text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
                  {activeModalItem.regionName}
                </span>
                <span className="text-xs font-bold text-emerald-600">Sản lượng {activeModalItem.annualVolume}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">{activeModalItem.title}</h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6">{activeModalItem.description}</p>

              {/* Standard Pills */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  Chứng nhận & Tiêu chuẩn xuất khẩu
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalItem.standards.map((std) => (
                    <span key={std} className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-bold border border-emerald-200">
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Products List */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Sản phẩm xuất khẩu chủ lực</h4>
                <div className="grid grid-cols-2 gap-2">
                  {activeModalItem.exportProducts.map((p) => (
                    <div key={p} className="p-2.5 rounded-xl bg-slate-50 border border-gray-200 text-xs font-semibold text-gray-800 flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Ports / Partners */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Đại lý & Cảng tiếp nhận chính
                </h4>
                <p className="text-sm font-medium text-gray-700">{activeModalItem.keyPartners.join(' • ')}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="px-6 py-2.5 bg-emerald-700 text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors text-sm"
                >
                  Đóng cửa sổ
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
