"use client"

import React, { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import { Menu, X } from "lucide-react"

const Header: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const location = useLocation()
  const isHomePage = location.pathname === "/"

  const scrollToSection = (sectionId: string) => {
    setIsDrawerOpen(false)
    if (isHomePage) {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      window.location.href = `/#${sectionId}`
    }
  }

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img src="/output.png" alt="Balact Logo" className="w-12 h-12 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent">
                balact
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {["home", "services", "about"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-gray-700 hover:text-teal-800 transition-all duration-300 font-medium"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <Link
                to="/blog"
                className={`transition-all duration-300 font-medium ${
                  location.pathname === "/blog"
                    ? "text-teal-800 font-bold"
                    : "text-gray-700 hover:text-teal-800"
                }`}
              >
                Resources
              </Link>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-teal-800 to-teal-700 hover:from-teal-900 hover:to-teal-800 text-yellow-300 font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Menu className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${
          isDrawerOpen ? "visible" : "invisible"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isDrawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsDrawerOpen(false)}
        ></div>

        {/* Drawer Content */}
        <div
          className={`absolute right-0 top-0 h-full w-80 bg-white rounded-l-2xl shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full p-6">
            {/* Drawer Header */}
            <div className="flex justify-between items-center mb-8">
              <Link
                to="/"
                className="flex items-center space-x-2"
                onClick={() => setIsDrawerOpen(false)}
              >
                <img src="/output.png" alt="Balact Logo" className="w-10 h-10 object-contain" />
                <span className="text-xl font-bold bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent">
                  balact
                </span>
              </Link>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            {/* Nav Items */}
            <nav className="flex flex-col space-y-6 flex-grow">
              {["home", "services", "about"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-left text-gray-700 hover:text-teal-800 transition-colors duration-300 font-medium py-2 border-b border-gray-100"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <Link
                to="/blog"
                onClick={() => setIsDrawerOpen(false)}
                className={`text-left py-2 border-b border-gray-100 transition-colors duration-300 font-medium ${
                  location.pathname === "/blog"
                    ? "text-teal-800 font-bold"
                    : "text-gray-700 hover:text-teal-800"
                }`}
              >
                Resources
              </Link>
            </nav>

            {/* CTA */}
            <div className="mt-auto pt-4">
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-teal-800 to-teal-700 hover:from-teal-900 hover:to-teal-800 text-yellow-300 font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
