"use client"

import React, { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Calendar, Clock, X, Share2, Copy, Printer } from "lucide-react"
import { motion, AnimatePresence, Variants } from "framer-motion"

type Article = {
  id: number
  title: string
  excerpt: string
  category: string
  author?: string
  date: string
  readTime: string
  image: string
  fullContent?: string
}

const articlesData: Article[] = [
  {
    id: 3,
    title: "Smart Automation: How to Eliminate 90% of Manual Bookkeeping",
    excerpt:
      "Transform your accounting processes with intelligent automation that learns from your business patterns and optimizes workflows.",
    category: "Automation",
    author: "Balact Team",
    date: "March 10, 2024",
    readTime: "7 min read",
    image: "682c73e6fb525ba006d5d113_Automated bookkeeping.png",
    fullContent: `Introduction

Automation has matured to the point where repetitive bookkeeping tasks can be handled with minimal human intervention.

Key capabilities

1. Bank-feed reconciliation: Automated matching reduces time spent on reconciliations by 80-95%.
2. Invoice capture: OCR + rules-based classification extracts line items and matches to POs automatically.
3. Exception routing: Only anomalies are surfaced to accountants, saving review time.

Real results

- Fewer errors, faster closes.
- Accountants focus on analysis rather than data entry.
- ROI commonly within 3–6 months for mid-size firms.

Implementation tips

- Start with high-volume, repetitive processes.
- Design clear exception-handling flows.
- Ensure data lineage for auditability.`,
  },
  {
    id: 4,
    title: "Digital Transformation Success: Real Client Results",
    excerpt:
      "See how our clients achieved 300% ROI through strategic digital finance transformation and data-driven decision making.",
    category: "Success Stories",
    author: "Balact Team",
    date: "March 8, 2024",
    readTime: "6 min read",
    image: "KM-Digital-Transformation-Success-Metrics-Image.jpg",
    fullContent: `Overview

Digital transformation combines process, people and technology. The most successful programs align incentives and measure the right KPIs.

Case highlights

- Client A: Reduced month-end close by 60% and increased forecasting accuracy.
- Client B: Centralised procurement saved 12% of spend through better supplier management.

Advice

Map processes, automate where repeatable, and invest in training for adoption.`,
  },
  {
    id: 5,
    title: "Next-Gen Compliance: Staying Ahead of Regulatory Changes",
    excerpt:
      "Navigate the evolving regulatory landscape with proactive compliance strategies and automated monitoring systems.",
    category: "Compliance",
    author: "Balact Team",
    date: "March 5, 2024",
    readTime: "9 min read",
    image: "Mastering_Compliance.jpg",
    fullContent: `Why proactive matters

Regulation evolves fast. Automated monitoring and clear ownership minimize risk.

Tactics

- Continuous rule updates
- Audit trails
- Alerts for threshold breaches

Outcome

Reduced fines and faster remediation.`,
  },
  {
    id: 6,
    title: "Strategic Financial Planning for High-Growth Businesses",
    excerpt:
      "Unlock exponential growth with advanced financial strategies designed for ambitious entrepreneurs and scaling companies.",
    category: "Growth Strategy",
    author: "Balact Team",
    date: "March 3, 2024",
    readTime: "8 min read",
    image: "Strategic Finance Planning (1).webp",
    fullContent: `Core idea

Plan with scenarios: best, base, downside. Use rolling forecasts and link to operational KPIs.

Steps

1. Clean historicals
2. Build driver-based model
3. Run weekly rolling forecasts

Result: faster funding decisions and clearer growth levers.`,
  },
  {
    id: 7,
    title: "The Psychology of Financial Decision Making in Business",
    excerpt:
      "Understand the behavioral factors that impact financial choices and learn to make more rational, profitable decisions.",
    category: "Business Psychology",
    author: "Balact Team",
    date: "March 1, 2024",
    readTime: "7 min read",
    image: "1725474821314.png",
    fullContent: `Behavioral biases

Common biases: anchoring, loss aversion, overconfidence.

Mitigations

- Use pre-mortems
- Double-blind forecasts
- External validation`,
  },
  {
    id: 8,
    title: "Blockchain and Cryptocurrency: Accounting for the Future",
    excerpt:
      "Prepare your business for the digital asset revolution with comprehensive crypto accounting and blockchain integration strategies.",
    category: "Emerging Tech",
    author: "Balact Team",
    date: "February 28, 2024",
    readTime: "11 min read",
    image: "images.jpeg",
    fullContent: `Short primer

Crypto assets require clear classification and controls.

Focus areas

- Asset classification
- Valuation policies
- Tax treatment and reporting`,
  },
]

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const modalVariants: Variants = {
  hidden: { y: 30, opacity: 0, scale: 0.98 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 28 },
  },
  exit: { y: 16, opacity: 0, scale: 0.995, transition: { duration: 0.18 } },
}

const ArticleGrid: React.FC = () => {
  const [openArticle, setOpenArticle] = useState<Article | null>(null)
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base")
  const contentRef = useRef<HTMLDivElement | null>(null)
  const modalRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = openArticle ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [openArticle])

  // progress calculation for modal content
  useEffect(() => {
    if (!openArticle || !contentRef.current) {
      setProgress(0)
      return
    }
    const el = contentRef.current
    const onScroll = () => {
      const sc = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      const pct = total > 0 ? Math.round((sc / total) * 100) : 0
      setProgress(Math.min(100, Math.max(0, pct)))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => el.removeEventListener("scroll", onScroll)
  }, [openArticle, fontSize])

  // keyboard: Escape to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenArticle(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // focus trap + return
  useEffect(() => {
    if (!openArticle || !modalRef.current) return
    const root = modalRef.current
    const selector = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    const prevActive = document.activeElement as HTMLElement | null

    const focusFirst = () => {
      const list = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length
      )
      list[0]?.focus()
    }

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return
      const list = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length
      )
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      }
    }

    document.addEventListener("keydown", onTab)
    setTimeout(focusFirst, 60)
    return () => {
      document.removeEventListener("keydown", onTab)
      prevActive?.focus?.()
    }
  }, [openArticle])

  const showToast = (text: string) => {
    setToast(text)
    setTimeout(() => setToast(null), 1600)
  }

  const handleShare = async (article: Article) => {
    const url = `${window.location.origin}/articles/${article.id}`
    try {
      if ((navigator as any).share) {
        await (navigator as any).share({ title: article.title, text: article.excerpt, url })
      } else {
        await navigator.clipboard.writeText(url)
        showToast("Link copied")
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url)
        showToast("Link copied")
      } catch {
        showToast("Could not copy")
      }
    }
  }

  const handleCopy = async (article: Article) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/articles/${article.id}`)
      showToast("Link copied")
    } catch {
      showToast("Copy failed")
    }
  }

  const handlePrint = () => {
    if (!openArticle) return
    const w = window.open("", "_blank", "width=900,height=700")
    if (!w) {
      showToast("Unable to open print window")
      return
    }
    w.document.write(`
      <html><head><title>${openArticle.title}</title>
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <style>body{font-family:Inter,system-ui,Arial;padding:24px;color:#0f172a}h1{color:#065f46}</style>
      </head><body>
      <h1>${openArticle.title}</h1>
      <p><strong>${openArticle.author || ""}</strong> — ${openArticle.date} • ${openArticle.readTime}</p>
      <div>${(openArticle.fullContent || "").replace(/\n/g, "<br/>")}</div>
      </body></html>
    `)
    w.document.close()
    setTimeout(() => w.print(), 500)
  }

  const fontClass = fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"

  return (
    <>
      <div className="grid md:grid-cols-2 gap-8">
        {articlesData.map((article) => (
          <Card
            key={article.id}
            className="group relative overflow-hidden bg-white/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 rounded-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative h-48">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                loading="lazy"
                className="w-full h-full object-cover rounded-t-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-gradient-to-r from-lime-500 to-lime-600 text-white text-xs px-3 py-1 font-semibold">
                {article.category}
              </Badge>
            </div>

            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-lg font-bold text-teal-800 hover:text-teal-700 cursor-pointer line-clamp-2 leading-tight">
                {article.title}
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                {article.excerpt}
              </CardDescription>
            </CardHeader>

            <CardContent className="relative z-10">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {article.date}
                </div>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {article.readTime}
                </div>
              </div>

              <Button
                size="sm"
                onClick={() => setOpenArticle(article)}
                className="bg-gradient-to-r from-teal-800 to-teal-700 hover:from-teal-900 hover:to-teal-800 text-yellow-300 text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                aria-haspopup="dialog"
              >
                Explore
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {openArticle && (
          <motion.div
            key={`article-modal-${openArticle.id}`}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            aria-modal="true"
            role="dialog"
            aria-labelledby={`article-title-${openArticle.id}`}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
              onClick={() => setOpenArticle(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
  ref={modalRef}
  variants={modalVariants}
  initial="hidden"
  animate="visible"
  exit="exit"
  onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
  className="relative z-10 max-w-3xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
  role="document"
>

              {/* Header */}
              <div className="flex items-start justify-between p-4 border-b border-gray-100">
                <div>
                  <h3 id={`article-title-${openArticle.id}`} className="text-lg font-bold text-teal-800">
                    {openArticle.title}
                  </h3>
                  <div className="mt-1 text-xs text-gray-500 flex items-center gap-4">
                    <span>{openArticle.author}</span>
                    <span>•</span>
                    <span>{openArticle.date}</span>
                    <span>•</span>
                    <span>{openArticle.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1">
                    <button onClick={() => setFontSize("sm")} className={`px-2 py-1 rounded ${fontSize === "sm" ? "bg-teal-100" : ""}`} aria-label="Small text">A-</button>
                    <button onClick={() => setFontSize("base")} className={`px-2 py-1 rounded ${fontSize === "base" ? "bg-teal-100" : ""}`} aria-label="Normal text">A</button>
                    <button onClick={() => setFontSize("lg")} className={`px-2 py-1 rounded ${fontSize === "lg" ? "bg-teal-100" : ""}`} aria-label="Large text">A+</button>
                  </div>

                  <button title="Share" onClick={() => handleShare(openArticle)} className="p-2 rounded-lg hover:bg-gray-100">
                    <Share2 className="h-4 w-4 text-gray-600" />
                  </button>
                  <button title="Copy link" onClick={() => handleCopy(openArticle)} className="p-2 rounded-lg hover:bg-gray-100">
                    <Copy className="h-4 w-4 text-gray-600" />
                  </button>
                  <button title="Print" onClick={handlePrint} className="p-2 rounded-lg hover:bg-gray-100">
                    <Printer className="h-4 w-4 text-gray-600" />
                  </button>

                  <button aria-label="Close" onClick={() => setOpenArticle(null)} className="p-2 rounded-full hover:bg-gray-100">
                    <X className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Progress */}
              <div className="h-1 bg-gray-100">
                <div style={{ width: `${progress}%` }} className="h-1 bg-teal-600 transition-all" />
              </div>

              {/* Content */}
              <div ref={contentRef} tabIndex={0} className={`p-6 max-h-[65vh] overflow-auto prose prose-teal ${fontClass}`}>
                {openArticle.image && (
                  <img src={openArticle.image} alt={openArticle.title} loading="lazy" className="w-full h-56 object-cover rounded-lg mb-4" />
                )}

                {openArticle.fullContent
                  ? openArticle.fullContent.split("\n\n").map((para, i) => {
                      if (/^\s*[-*]\s+/.test(para)) {
                        const items = para.split("\n").map((li) => li.replace(/^\s*[-*]\s+/, ""))
                        return (
                          <ul key={i} className="mb-4">
                            {items.map((it, idx) => (
                              <li key={idx}>{it}</li>
                            ))}
                          </ul>
                        )
                      }
                      if (/^\s*\d+\.\s+/.test(para)) {
                        const items = para.split("\n").map((li) => li.replace(/^\s*\d+\.\s+/, ""))
                        return (
                          <ol key={i} className="mb-4 list-decimal ml-6">
                            {items.map((it, idx) => (
                              <li key={idx}>{it}</li>
                            ))}
                          </ol>
                        )
                      }
                      return <p key={i} className="mb-4">{para}</p>
                    })
                  : <p>Full article content not available.</p>}
              </div>

              {/* Footer (Close button only, green) */}
              <div className="flex items-center justify-end gap-3 p-4 border-t border-gray-100">
                <Button
                  onClick={() => setOpenArticle(null)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <div aria-live="polite" className="fixed right-4 bottom-6 z-50">
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="bg-gray-900 text-white px-4 py-2 rounded-md shadow-md">
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* reduced-motion fallback */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .framer-motion { transition:none!important; animation:none!important; }
        }
      `}</style>
    </>
  )
}

export default ArticleGrid
