"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Search, Sparkles } from "lucide-react"

const BlogHero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search functionality
    console.log("Searching for:", searchQuery)
  }

  return (
    <section className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 pt-8 md:pt-12 pb-12 overflow-hidden">
      {/* Animated Background Elements (reduced offsets) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-lime-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 mb-6 border border-white/20">
            <Sparkles className="h-5 w-5 text-yellow-300 mr-2" />
            <span className="text-white/90 font-medium">Insights & Innovation</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-200 to-lime-300 bg-clip-text text-transparent">
              Financial Intelligence
            </span>
            <br />
            <span className="text-white">Hub</span>
          </h1>

          <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 font-light">
            Discover cutting-edge strategies, emerging trends, and actionable insights that will revolutionize your
            business financial management.
          </p>

          {/* Enhanced Search Bar */}
          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400/20 to-yellow-300/20 rounded-2xl blur" />
            <div className="relative bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-1">
              <div className="flex items-center">
                <Search className="absolute left-4 text-white/60 h-5 w-5" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for insights..."
                  className="pl-12 bg-transparent border-0 text-white placeholder-white/60 focus:ring-0 rounded-xl"
                />
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-600 hover:to-lime-700 text-white rounded-xl px-5 py-2 m-1"
                >
                  Search
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default BlogHero
