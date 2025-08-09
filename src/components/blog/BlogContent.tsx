"use client"

import type React from "react"
import ArticleGrid from "./ArticleGrid"
import BlogSidebar from "./BlogSidebar"
import { Target } from "lucide-react"

const BlogContent: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-teal-50 to-lime-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-lime-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-teal-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Centered header with improved spacing */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 shadow-sm hover:shadow-md transition-shadow duration-300">
            <Target className="h-5 w-5 text-teal-700 mr-2 flex-shrink-0" />
            <span className="text-teal-800 font-semibold text-lg">Latest Insights</span>
          </div>
        </div>

        {/* Responsive grid layout */}
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          {/* Articles Grid - now properly centered */}
          <div className="lg:col-span-2 w-full max-w-4xl mx-auto">
            <ArticleGrid />
          </div>

          {/* Sidebar - improved spacing */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogContent