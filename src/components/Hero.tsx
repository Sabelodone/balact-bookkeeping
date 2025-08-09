"use client"

import type React from "react"
import { Button } from "./ui/button"
import { Sparkles, Zap } from "lucide-react"

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 py-20 min-h-[75vh] flex items-center overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-36 -right-36 w-72 h-72 bg-lime-400/18 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-36 -left-36 w-72 h-72 bg-yellow-300/18 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-400/8 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center bg-white/8 backdrop-blur-md rounded-full px-5 py-2 mb-6 border border-white/12">
            <Sparkles className="h-5 w-5 text-yellow-300 mr-2" />
            <span className="text-white/90 font-medium text-base">Transform Your Business Finances</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-200 to-lime-300 bg-clip-text text-transparent">
              Smart Financial
            </span>
            <br />
            <span className="text-white">Solutions for</span>
            <br />
            <span className="bg-gradient-to-r from-lime-300 to-yellow-300 bg-clip-text text-transparent">
              Growing Businesses
            </span>
          </h1>

          <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl mx-auto font-light">
            Elevate your business with our cutting-edge accounting services. We don't just manage your books – we unlock
            your financial potential and drive sustainable growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 hover:from-yellow-500 hover:to-yellow-400 text-teal-900 font-bold px-8 py-3 text-base rounded-xl shadow-lg hover:shadow-yellow-300/20 transition-all duration-200 transform hover:scale-105"
            >
              Start Your Journey
              <Zap className="ml-2 h-5 w-5" />
            </Button>

            
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
