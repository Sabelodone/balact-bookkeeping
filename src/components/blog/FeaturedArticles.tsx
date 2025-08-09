"use client"

import React, { useEffect, useRef, useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import {
  Calendar,
  User,
  Clock,
  ArrowRight,
  TrendingUp,
  X,
  Share2,
  Copy,
  Printer,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type Article = {
  id: number
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  featured?: boolean
  fullContent?: string
}

const featuredArticles: Article[] = [
  {
    id: 1,
    title: "Revolutionary AI-Powered Tax Strategies That Save Businesses 40% More",
    excerpt:
      "Discover how cutting-edge artificial intelligence is transforming tax optimization for South African businesses, delivering unprecedented savings.",
    category: "Innovation",
    author: "Balact Experts",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "Picture1 AI Tax.png",
    featured: true,
    fullContent: `Introduction

Artificial intelligence is reshaping tax strategy by automating complex analysis, identifying optimisation opportunities and lowering compliance costs.

What the AI does

1. Transaction classification — AI models tag and classify transactions in near-real time, ensuring deductions and incentives are not missed.
2. Scenario simulation — Run hundreds of tax scenarios (jurisdictional, timing, entity) to pick the optimal structure.
3. Anomaly detection — Flag unusual entries that drive audit risk.

Practical impact

- Typical clients see a 25–40% improvement in effective tax planning (case-dependent).
- Time-to-completion for quarterly tax reviews reduces from days to hours.
- Audit readiness increases because AI surfaces supporting docs and rationale.

Implementation considerations

- Data quality: garbage in, garbage out — prepare clean ledgers.
- Human oversight: AI should augment, not replace, tax professionals.
- Security & compliance: keep models and data on secure infrastructure and observe local data residency rules.

Conclusion

AI offers a leap in both the depth of analysis and operational speed of tax planning. For most mid-size businesses in South Africa, the ROI is realized within a fiscal year.`,
  },
  {
    id: 2,
    title: "The Future of Business Finance: Predictive Analytics in Action",
    excerpt:
      "Learn how predictive financial modeling is helping businesses anticipate market changes and optimize cash flow like never before.",
    category: "Future Tech",
    author: "Balact Experts",
    date: "March 12, 2024",
    readTime: "10 min read",
    image: "Screenshot 2025-08-06 105754.png",
    featured: true,
    fullContent: `Overview

Predictive analytics combines historical financials with external data (market indicators, seasonality, supplier performance) to forecast cash flow, revenue and risk.

Key techniques

- Time-series forecasting (ARIMA, Prophet)
- Feature engineering (promotions, macro indicators)
- Ensemble models to reduce single-model bias

Benefits

- Better working-capital planning
- Early warning for liquidity shortfalls
- Smarter capital allocation decisions

Case study summary

A retail client used predictive analytics to reduce stockouts by 18% and free up 12% of working capital through more accurate reorder points.

Implementation notes

Begin with high-quality historical data, iterate models monthly, and operationalise results into dashboards and triggers for finance teams.

Summary

Predictive analytics turns reactive finance into proactive strategy. The tools are accessible — the work is discipline: clean data, frequent retraining, and clear ownership.`,
  },
]

export default function FeaturedArticles() {
  const [openArticle, setOpenArticle] = useState<Article | null>(null)
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base")
  const [toastText, setToastText] = useState<string | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const modalRef = useRef<HTMLDivElement | null>(null)

  // body scroll lock
  useEffect(() => {
    document.body.style.overflow = openArticle ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [openArticle])

  // progress calculation when article open
  useEffect(() => {
    if (!openArticle || !contentRef.current) {
      setProgress(0)
      return
    }
    const el = contentRef.current

    const onScroll = () => {
      const scrollTop = el.scrollTop
      const scrollHeight = el.scrollHeight - el.clientHeight
      const pct = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0
      setProgress(pct)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => el.removeEventListener("scroll", onScroll)
  }, [openArticle, fontSize])

  // close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenArticle(null)
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  // small toast helper
  const showToast = (text: string) => {
    setToastText(text)
    setTimeout(() => setToastText(null), 1800)
  }

  // share / copy / print handlers
  const handleShare = async (article: Article) => {
    const url = `${window.location.origin}/articles/${article.id}`
    try {
      if ((navigator as any).share) {
        await (navigator as any).share({
          title: article.title,
          text: article.excerpt,
          url,
        })
      } else {
        await navigator.clipboard.writeText(url)
        showToast("Link copied to clipboard")
      }
    } catch {
      showToast("Could not share — link copied")
      try {
        await navigator.clipboard.writeText(url)
      } catch {
        /* ignore */
      }
    }
  }

  const handleCopyLink = async (article: Article) => {
    const url = `${window.location.origin}/articles/${article.id}`
    try {
      await navigator.clipboard.writeText(url)
      showToast("Link copied")
    } catch {
      showToast("Copy failed")
    }
  }

  const handlePrint = () => {
    // prints the modal content only (open a new window with content)
    if (!openArticle) return
    const printWindow = window.open("", "_blank", "width=800,height=600")
    if (!printWindow) {
      showToast("Cannot open print window")
      return
    }
    const html = `
      <html>
        <head>
          <title>${openArticle.title}</title>
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <style>
            body { font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; padding: 24px; color:#0f172a; }
            h1 { color: #065f46; }
            img { max-width:100%; height:auto; border-radius:8px; }
          </style>
        </head>
        <body>
          <h1>${openArticle.title}</h1>
          <p><strong>${openArticle.author}</strong> — ${openArticle.date} • ${openArticle.readTime}</p>
          <div>${openArticle.fullContent?.replace(/\n/g, "<br/>") || ""}</div>
        </body>
      </html>
    `
    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => printWindow.print(), 500)
  }

  // accessibility: trap focus within modal when open
  useEffect(() => {
    if (!openArticle || !modalRef.current) return
    const root = modalRef.current
    const focusableSelector = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return
      const focusables = Array.from(root.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      }
    }

    document.addEventListener("keydown", handleKey)
    const prevActive = document.activeElement as HTMLElement | null
    // focus first focusable
    setTimeout(() => {
      const focusables = Array.from(root.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length
      )
      focusables[0]?.focus()
    }, 80)

    return () => {
      document.removeEventListener("keydown", handleKey)
      prevActive?.focus?.()
    }
  }, [openArticle])

  const fontClass = fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-lime-50/50 to-teal-50/50 pointer-events-none"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-lime-100 to-teal-100 rounded-full px-6 py-3 mb-6">
            <TrendingUp className="h-5 w-5 text-teal-700 mr-2" />
            <span className="text-teal-800 font-semibold">Featured Insights</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent mb-4">
            Revolutionary Content
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Game-changing insights that are reshaping the future of business finance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {featuredArticles.map((article) => (
            <Card
              key={article.id}
              className="group relative overflow-hidden bg-white/70 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 rounded-3xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-lime-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-64">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-t-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <Badge className="absolute top-6 left-6 bg-gradient-to-r from-lime-500 to-lime-600 text-white px-4 py-2 text-sm font-semibold">
                  {article.category}
                </Badge>
              </div>

              <CardHeader className="relative z-10 p-8">
                <CardTitle className="text-2xl font-bold text-teal-800 hover:text-teal-700 cursor-pointer leading-tight mb-4">
                  {article.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg leading-relaxed">{article.excerpt}</CardDescription>
              </CardHeader>

              <CardContent className="relative z-10 px-8 pb-8">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {article.date}
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {article.readTime}
                  </div>
                </div>

                <Button
                  onClick={() => setOpenArticle(article)}
                  className="bg-gradient-to-r from-teal-800 to-teal-700 text-yellow-300 font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center"
                  aria-haspopup="dialog"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {openArticle && (
          <motion.div
            key={`modal-${openArticle.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            aria-modal="true"
            role="dialog"
            aria-labelledby={`article-title-${openArticle.id}`}
          >
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenArticle(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal box */}
            <motion.div
              ref={modalRef}
              initial={{ y: 24, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 12, scale: 0.99, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative z-10 max-w-4xl w-full mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
              role="document"
            >
              {/* Header + controls */}
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100">
                <div>
                  <h2 id={`article-title-${openArticle.id}`} className="text-xl md:text-2xl font-bold text-teal-800">
                    {openArticle.title}
                  </h2>
                  <div className="mt-1 text-sm text-gray-500 flex items-center gap-4">
                    <span className="flex items-center gap-2"><User className="h-4 w-4" />{openArticle.author}</span>
                    <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{openArticle.date}</span>
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4" />{openArticle.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* text size */}
                  <div className="inline-flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1">
                    <button
                      aria-label="Smaller text"
                      onClick={() => setFontSize("sm")}
                      className={`px-2 py-1 rounded ${fontSize === "sm" ? "bg-teal-100" : ""}`}
                    >
                      A-
                    </button>
                    <button
                      aria-label="Normal text"
                      onClick={() => setFontSize("base")}
                      className={`px-2 py-1 rounded ${fontSize === "base" ? "bg-teal-100" : ""}`}
                    >
                      A
                    </button>
                    <button
                      aria-label="Larger text"
                      onClick={() => setFontSize("lg")}
                      className={`px-2 py-1 rounded ${fontSize === "lg" ? "bg-teal-100" : ""}`}
                    >
                      A+
                    </button>
                  </div>

                  <button
                    title="Share"
                    onClick={() => handleShare(openArticle)}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Share2 className="h-5 w-5 text-gray-600" />
                  </button>
                  <button
                    title="Copy link"
                    onClick={() => handleCopyLink(openArticle)}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Copy className="h-5 w-5 text-gray-600" />
                  </button>
                  <button
                    title="Print"
                    onClick={handlePrint}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Printer className="h-5 w-5 text-gray-600" />
                  </button>

                  <button
                    aria-label="Close article"
                    onClick={() => setOpenArticle(null)}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* progress bar */}
              <div className="h-1 bg-gray-100">
                <div
                  className="h-1 bg-teal-600"
                  style={{ width: `${progress}%`, transition: "width 120ms linear" }}
                  aria-hidden
                />
              </div>

              {/* Content area */}
              <div
                ref={contentRef}
                className={`p-6 max-h-[70vh] overflow-auto bg-white prose prose-teal ${fontClass} md:prose-lg`}
                tabIndex={0}
              >
                {/* responsive image */}
                {openArticle.image && (
                  <img
                    src={openArticle.image}
                    alt={openArticle.title}
                    loading="lazy"
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                )}

                {/* render paragraphs (simple parsing) */}
                {openArticle.fullContent
                  ? openArticle.fullContent.split("\n\n").map((para, idx) => {
                      // render lists if paragraph starts with hyphen or number
                      if (/^\s*[-*]\s+/.test(para)) {
                        const items = para.split("\n").map((li) => li.replace(/^\s*[-*]\s+/, ""))
                        return (
                          <ul key={idx} className="mb-4">
                            {items.map((it, i) => (
                              <li key={i}>{it}</li>
                            ))}
                          </ul>
                        )
                      }
                      if (/^\s*\d+\.\s+/.test(para)) {
                        const items = para.split("\n").map((li) => li.replace(/^\s*\d+\.\s+/, ""))
                        return (
                          <ol key={idx} className="mb-4 list-decimal ml-6">
                            {items.map((it, i) => (
                              <li key={i}>{it}</li>
                            ))}
                          </ol>
                        )
                      }
                      return (
                        <p key={idx} className="mb-4">
                          {para}
                        </p>
                      )
                    })
                  : (
                    <p>Full article content not available.</p>
                  )}
              </div>

              {/* footer */}
              <div className="flex items-center justify-between gap-4 p-4 border-t border-gray-100">
                <div className="text-sm text-gray-500">End of article</div>
                <div className="flex items-center gap-3">
                  <Button onClick={() => setOpenArticle(null)} className="bg-green border border-gray-200 text-gray-700 px-4 py-2 rounded-lg">
                    Close
                  </Button>
                  
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* toast */}
      <div
        aria-live="polite"
        className="fixed right-4 bottom-6 z-50"
      >
        <AnimatePresence>
          {toastText && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="bg-gray-900 text-white px-4 py-2 rounded-md shadow-md"
            >
              {toastText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* reduced motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .framer-motion { transition: none !important; animation: none !important; }
        }
      `}</style>
    </section>
  )
}
