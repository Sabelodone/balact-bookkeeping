import type React from "react"
import Header from "../components/Header"
import BlogHero from "../components/blog/BlogHero"
import FeaturedArticles from "../components/blog/FeaturedArticles"
import BlogContent from "../components/blog/BlogContent"
import Footer from "../components/Footer"

const BlogPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
      <Header />
      <BlogHero />
      <FeaturedArticles />
      <BlogContent />
      <Footer />
    </div>
  )
}

export default BlogPage
