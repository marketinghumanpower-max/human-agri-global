import React, { useEffect, useState, useMemo } from 'react'
import type { ArticleCategory, NewsArticle } from '../types/news'
import { FEATURED_ARTICLE, ARTICLES_LIST } from '../data/newsData'
import { NewsHeroSection } from './NewsHeroSection'
import { NewsFeaturedSection } from './NewsFeaturedSection'
import { NewsGridSection } from './NewsGridSection'
import { NewsSidebar } from './NewsSidebar'
import { NewsGallerySection } from './NewsGallerySection'
import { NewsNewsletterCTA } from './NewsNewsletterCTA'
import { NewsDetailModal } from './NewsDetailModal'

export const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [visibleCount, setVisibleCount] = useState(6)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Tin tức & Góc nhìn - Human Agri Global'
  }, [])

  // Combined list of all articles
  const allArticles = useMemo(() => {
    return [FEATURED_ARTICLE, ...ARTICLES_LIST]
  }, [])

  // Filtered articles based on selected category and search input
  const filteredArticles = useMemo(() => {
    return allArticles.filter((art) => {
      const matchCategory =
        selectedCategory === 'ALL' || art.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchSearch =
        !query ||
        art.title.toLowerCase().includes(query) ||
        art.excerpt.toLowerCase().includes(query) ||
        art.categoryLabelVi.toLowerCase().includes(query) ||
        (art.tags && art.tags.some((tag) => tag.toLowerCase().includes(query)))

      return matchCategory && matchSearch
    })
  }, [allArticles, selectedCategory, searchQuery])

  // Featured top article logic
  const featuredArticle = useMemo(() => {
    if (selectedCategory !== 'ALL') return null
    if (searchQuery.trim()) return null
    return FEATURED_ARTICLE
  }, [selectedCategory, searchQuery])

  // Remaining articles for grid
  const gridArticles = useMemo(() => {
    let list = filteredArticles
    if (featuredArticle) {
      list = list.filter((art) => art.id !== featuredArticle.id)
    }
    return list.slice(0, visibleCount)
  }, [filteredArticles, featuredArticle, visibleCount])

  const hasMore = useMemo(() => {
    let total = filteredArticles.length
    if (featuredArticle) total -= 1
    return visibleCount < total
  }, [filteredArticles, featuredArticle, visibleCount])

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4)
  }

  const handleSelectArticleById = (id: string) => {
    const found = allArticles.find((a) => a.id === id)
    if (found) setSelectedArticle(found)
  }

  return (
    <div className="w-full bg-white text-[#17251C] font-sans antialiased overflow-x-hidden min-h-screen">
      {/* 1. Light Hero Header + Category Tabs */}
      <NewsHeroSection
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat)
          setVisibleCount(6)
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q)
          setVisibleCount(6)
        }}
        totalArticles={filteredArticles.length}
      />

      {/* 2. Main Page Layout (8 cols Main News + 4 cols Rich Sidebar) */}
      <main className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16 pt-10 pb-[96px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px]">
          {/* Main Content (8 cols) */}
          <div className="lg:col-span-8">
            {/* Featured Article Story */}
            {featuredArticle && (
              <NewsFeaturedSection
                article={featuredArticle}
                onSelectArticle={(art) => setSelectedArticle(art)}
              />
            )}

            {/* Secondary Articles Grid */}
            <NewsGridSection
              articles={gridArticles}
              onSelectArticle={(art) => setSelectedArticle(art)}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          </div>

          {/* Rich Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <NewsSidebar onSelectArticleById={handleSelectArticleById} />
          </div>
        </div>

        {/* 3. Media Gallery Showcase */}
        <NewsGallerySection />

        {/* 4. Newsletter Subscription Box */}
        <NewsNewsletterCTA />
      </main>

      {/* 5. Article Reader Modal */}
      <NewsDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  )
}
