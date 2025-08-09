"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Badge } from "../ui/badge"
import { Link } from "react-router-dom"
import { Sparkles, Target } from "lucide-react"

const BlogSidebar: React.FC = () => {
  const [email, setEmail] = useState("")

  const categories = [
  { name: "Innovation", count: 1 },
  { name: "Future Tech", count: 1 },
  { name: "Automation", count: 1 },
  { name: "Success Stories", count: 1 },
  { name: "Compliance", count: 1 },
  { name: "Growth Strategy", count: 1 },
  { name: "Business Psychology", count: 0 },
  { name: "Emerging Tech", count: 0 },
]


  const recentPosts = [
    {
      title: "AI-Driven Cash Flow Optimization Techniques",
      date: "March 14, 2024",
      category: "Innovation",
    },
    {
      title: "Quantum Computing's Impact on Financial Modeling",
      date: "March 11, 2024",
      category: "Future Tech",
    },
    {
      title: "Sustainable Finance: ESG Reporting Made Simple",
      date: "March 9, 2024",
      category: "Compliance",
    },
  ]

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  const scrollToContact = () => {
    window.location.href = "/#contact"
  }

  return (
    <div className="space-y-8">
      {/* Categories */}
      <Card className="bg-white/60 backdrop-blur-md shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-teal-800 to-teal-700 text-white p-6">
          <CardTitle className="text-xl font-bold">Explore Topics</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {categories.map((category) => (
              <div key={category.name} className="flex items-center justify-between group cursor-pointer">
                <Link to="#" className="text-gray-700 hover:text-teal-800 transition-colors duration-300 font-medium">
                  {category.name}
                </Link>
                <Badge className="bg-gradient-to-r from-lime-100 to-lime-200 text-lime-700 hover:from-lime-200 hover:to-lime-300 transition-all duration-300">
                  {category.count}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card className="bg-white/60 backdrop-blur-md shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-lime-600 to-lime-700 text-white p-6">
          <CardTitle className="text-xl font-bold">Trending Now</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-6">
            {recentPosts.map((post, index) => (
              <div key={index} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0 group">
                <Link to="#" className="block">
                  <h4 className="text-sm font-bold text-gray-900 hover:text-teal-800 transition-colors duration-300 mb-3 leading-tight">
                    {post.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="font-medium">{post.date}</span>
                    <Badge className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-700 text-xs px-2 py-1">
                      {post.category}
                    </Badge>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-gradient-to-br from-teal-100 to-lime-100 shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="p-6">
          <CardTitle className="text-xl font-bold text-teal-800 flex items-center">
            <Sparkles className="h-5 w-5 mr-2" />
            Stay Ahead
          </CardTitle>
          <CardDescription className="text-teal-700 font-medium">Stay Ahead</CardDescription>
          <CardDescription className="text-teal-700 font-medium">
            Get exclusive insights and cutting-edge strategies delivered weekly
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <form onSubmit={handleNewsletterSubmit}>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              type="email"
              className="rounded-xl border-white/50 bg-white/70 backdrop-blur-sm focus:border-teal-500 focus:ring-teal-500 mb-4"
            />
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-800 to-teal-700 hover:from-teal-900 hover:to-teal-800 text-yellow-300 font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Join the Elite
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact CTA */}
      <Card className="bg-gradient-to-br from-lime-100 to-yellow-100 shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="p-6">
          <CardTitle className="text-xl font-bold text-teal-800 flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Ready to Transform?
          </CardTitle>
          <CardDescription className="text-teal-700 font-medium">
            Let our experts craft a custom financial strategy for your business
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <Button
            onClick={scrollToContact}
            className="w-full bg-gradient-to-r from-lime-600 to-lime-700 hover:from-lime-700 hover:to-lime-800 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Your Journey
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default BlogSidebar
