import type React from "react"
import { Award, Sparkles, Target, Star, TrendingUp, PieChart } from "lucide-react"

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-teal-50 to-lime-50 relative overflow-hidden"
    >
      {/* decorative blurred blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 right-16 w-56 h-56 bg-lime-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-24 left-16 w-56 h-56 bg-teal-200/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: why choose us */}
          <div>
            <div className="inline-flex items-center bg-white/70 backdrop-blur-md rounded-full px-5 py-2 mb-6 border border-white/30 shadow-sm">
              <Award className="h-5 w-5 text-teal-700 mr-2" />
              <span className="text-teal-800 font-semibold text-sm tracking-wide">
                Why Choose Balact
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-5 leading-tight">
              <span className="bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent">
                Redefining
              </span>
              <br />
              <span className="text-gray-800">Financial Excellence</span>
            </h2>

            <p className="text-lg text-gray-700 mb-8 max-w-2xl">
              At Balact, we believe great financial management should feel personal, insightful, and
              empowering — not complicated. We combine innovative tools with hands-on expertise to
              help you make confident, profitable decisions.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-5">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-lime-400 to-lime-600 rounded-2xl flex items-center justify-center shadow-md">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-teal-800 mb-1">Innovation First</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Harnessing AI, automation, and the latest accounting tech for precision and
                    clarity.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-md">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-teal-800 mb-1">Results Driven</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Every strategy is tailored to maximize your returns and minimize waste.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center shadow-md">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-teal-800 mb-1">Premium Experience</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    A boutique approach — personal support, transparent advice, and no cookie-cutter
                    solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Impact card */}
          <div className="relative">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/30">
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent mb-8">
                Our Impact
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-lime-600 to-lime-500 bg-clip-text text-transparent">
                      35+
                    </div>
                    <div className="text-sm md:text-base text-gray-600 mt-1">
                      Success Stories
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-lime-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <TrendingUp className="h-8 w-8 text-lime-600" />
                  </div>
                </div>

                <div className="border-t border-white/20"></div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent">
                      R5M+
                    </div>
                    <div className="text-sm md:text-base text-gray-600 mt-1">
                      Revenue Optimized
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <PieChart className="h-8 w-8 text-yellow-600" />
                  </div>
                </div>

                <div className="border-t border-white/20"></div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
                      3+
                    </div>
                    <div className="text-sm md:text-base text-gray-600 mt-1">
                      Years Excellence
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <Award className="h-8 w-8 text-teal-600" />
                  </div>
                </div>

                <div className="mt-6 text-sm text-gray-600">
                  <span className="font-medium text-gray-800">Trusted</span> by
                  growing businesses who value accuracy, clarity, and discretion.
                </div>
              </div>
            </div>

            {/* floating badge */}
            <div className="absolute -top-6 right-6 hidden md:block">
              <div className="bg-white/95 backdrop-blur rounded-full px-4 py-2 shadow-md border border-white/40 flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium text-gray-800">
                  Boutique & Secure
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
