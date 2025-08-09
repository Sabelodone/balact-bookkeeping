"use client"

import React, { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"

const CONTENT: Record<
  string,
  { title: string; html: React.ReactNode }
> = {
  privacy: {
    title: "Privacy Policy",
    html: (
      <>
        <p className="mb-2 font-medium">Effective Date: 01/08/2025</p>

        <h4 className="mt-4 font-semibold">1. Introduction</h4>
        <p>
          Balact Bookkeeping Services ("we", "our", "us") is committed to protecting your privacy
          and personal information. This Privacy Policy outlines how we collect, use, and safeguard
          your data when you interact with our website and services.
        </p>

        <h4 className="mt-4 font-semibold">2. What We Collect</h4>
        <ul className="list-disc ml-5">
          <li>Name and contact details (email, phone number)</li>
          <li>Business name and related financial details (only when you become a client)</li>
          <li>Information submitted through contact forms or consultations</li>
          <li>Website usage data via cookies or analytics tools</li>
        </ul>

        <h4 className="mt-4 font-semibold">3. How We Use Your Information</h4>
        <ul className="list-disc ml-5">
          <li>Communicate with you</li>
          <li>Deliver our bookkeeping services</li>
          <li>Send you invoices, reports, and updates</li>
          <li>Improve our website and client experience</li>
          <li>Comply with legal and tax obligations</li>
        </ul>

        <h4 className="mt-4 font-semibold">4. How We Protect Your Information</h4>
        <p>
          All data is securely stored and accessed only by authorized personnel. We use secure systems
          (such as Google Drive, password-protected devices, and cloud-based accounting platforms) to
          manage client records.
        </p>

        <h4 className="mt-4 font-semibold">5. Sharing of Data</h4>
        <p>We do not sell, rent, or trade your personal information. We may share limited data with:</p>
        <ul className="list-disc ml-5">
          <li>SARS or other authorities (when legally required)</li>
          <li>Our accounting partners (only with your consent)</li>
        </ul>

        <h4 className="mt-4 font-semibold">6. Your Rights</h4>
        <p>Under POPIA, you may:</p>
        <ul className="list-disc ml-5">
          <li>Request access to your personal information</li>
          <li>Ask for corrections or deletions</li>
          <li>Opt-out of email communication</li>
        </ul>
        <p className="mt-2">
          To request this, please email us at <strong>info@balact.co.za</strong>.
        </p>

        <h4 className="mt-4 font-semibold">7. Cookies</h4>
        <p>
          We may use cookies to enhance your browsing experience. You can disable cookies in your
          browser settings at any time.
        </p>

        <h4 className="mt-4 font-semibold">8. Contact</h4>
        <p>
          For privacy questions, please contact:
          <br />
          <strong>📧 info@balact.co.za</strong>
          <br />
          <strong>📍 Johannesburg, South Africa</strong>
        </p>
      </>
    ),
  },

  terms: {
    title: "Terms of Service",
    html: (
      <>
        <p className="mb-2 font-medium">Effective Date: 01/08/2025</p>
        <p>
          These Terms govern your use of the Balact Bookkeeping Services website and services.
        </p>

        <h4 className="mt-4 font-semibold">1. Services</h4>
        <p>
          We provide freelance bookkeeping services to small businesses, freelancers, and entrepreneurs.
          Details of packages and pricing are available on our website or via consultation.
        </p>

        <h4 className="mt-4 font-semibold">2. Client Obligations</h4>
        <ul className="list-disc ml-5">
          <li>Provide accurate and timely financial information</li>
          <li>Respond to queries for reconciliation and reporting</li>
          <li>Pay fees as agreed upon in the service package</li>
        </ul>

        <h4 className="mt-4 font-semibold">3. Payments</h4>
        <p>
          Payment terms are outlined in your service agreement. Invoices are issued monthly in
          advance and payable within 7 days. Late payments may result in service suspension.
        </p>

        <h4 className="mt-4 font-semibold">4. Confidentiality</h4>
        <p>
          We treat all client data and business information as strictly confidential and will not
          disclose it without consent, unless legally required.
        </p>

        <h4 className="mt-4 font-semibold">5. Limitation of Liability</h4>
        <p>
          While we strive for accuracy and compliance, Balact Bookkeeping Services is not liable for:
        </p>
        <ul className="list-disc ml-5">
          <li>Client errors or omissions in provided data</li>
          <li>SARS penalties resulting from delays or non-compliance outside our control</li>
        </ul>

        <h4 className="mt-4 font-semibold">6. Termination</h4>
        <p>
          Either party may terminate services with 30 days’ notice. Balact reserves the right to
          terminate immediately if illegal activity, abuse, or breach of agreement occurs.
        </p>

        <h4 className="mt-4 font-semibold">7. Changes to Terms</h4>
        <p>
          We may update these Terms occasionally. Continued use of our website or services indicates
          your acceptance of any changes.
        </p>
      </>
    ),
  },

  disclaimer: {
    title: "Disclaimer",
    html: (
      <>
        <p className="mb-2 font-medium">⚠️ Disclaimer</p>
        <p>
          The information on this website is provided for general informational purposes only and does
          not constitute financial, tax, or legal advice.
        </p>
        <p className="mt-2">
          While we aim to provide accurate content, Balact Bookkeeping Services makes no warranties
          regarding completeness or accuracy. Users rely on any information at their own risk. We
          recommend consulting a qualified tax practitioner or legal advisor for decisions involving
          SARS compliance, financial planning, or legal matters.
        </p>
      </>
    ),
  },
}

const Footer: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [modalOpen, setModalOpen] = useState(false)
  const [activeKey, setActiveKey] = useState<keyof typeof CONTENT | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const goAndScroll = (sectionId: string) => {
    if (location.pathname === "/") {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" })
      } else {
        scrollToSection(sectionId)
      }
      return
    }
    navigate("/", { state: { scrollTo: sectionId } })
  }

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [modalOpen])

  useEffect(() => {
    if (!modalOpen) return
    closeBtnRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [modalOpen])

  const openModal = (key: keyof typeof CONTENT) => {
    setActiveKey(key)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setActiveKey(null)
  }

  return (
    <footer className="bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="mb-6">
              <img
                src="/trading.png"
                alt="Balact Trading Logo"
                className="h-25 w-60 object-contain"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-yellow-300 to-lime-300 bg-clip-text text-transparent">
              Services
            </h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <button
                  onClick={() => goAndScroll("services")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Strategic Bookkeeping
                </button>
              </li>
              <li>
                <button
                  onClick={() => goAndScroll("services")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Tax Optimization
                </button>
              </li>
              <li>
                <button
                  onClick={() => goAndScroll("services")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Growth Analytics
                </button>
              </li>
              <li>
                <button
                  onClick={() => goAndScroll("services")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Smart Payroll
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-yellow-300 to-lime-300 bg-clip-text text-transparent">
              Company
            </h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <button
                  onClick={() => goAndScroll("about")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => goAndScroll("top")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <Link to="/blog" className="hover:text-yellow-300 transition-colors duration-300">
                  Insights Hub
                </Link>
              </li>
              <li>
                <button
                  onClick={() => goAndScroll("contact")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-yellow-300 to-lime-300 bg-clip-text text-transparent">
              Legal
            </h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => openModal("privacy")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal("terms")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal("disclaimer")}
                  className="hover:text-yellow-300 transition-colors duration-300 text-left"
                >
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/70">
          <p>&copy; {new Date().getFullYear()} Balact Trading. All rights reserved. | Reg: 2017/199895/07</p>
          <p className="mt-1 text-sm text-white/50">
            Website developed by{" "}
            <a
              href="https://techartistrydesigns.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-300"
            >
              TechArtistry Designs
            </a>
          </p>
        </div>
      </div>

      {modalOpen && activeKey && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeModal}
            aria-hidden="true"
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-6 text-slate-800 shadow-2xl">
            <header className="flex items-start justify-between gap-4">
              <h2 id="modal-title" className="text-lg font-bold text-slate-900">
                {CONTENT[activeKey].title}
              </h2>
              <button
                ref={closeBtnRef}
                onClick={closeModal}
                aria-label="Close"
                className="ml-auto rounded bg-slate-100 px-3 py-1 text-slate-700 hover:bg-slate-200"
              >
                X
              </button>
            </header>

            <hr className="my-4" />

            <div className="prose max-w-none text-slate-700">
              {CONTENT[activeKey].html}
            </div>

            <footer className="mt-6 flex justify-end">
              <button
                onClick={closeModal}
                className="rounded bg-teal-700 px-4 py-2 text-white hover:bg-teal-600"
              >
                x
              </button>
            </footer>
          </div>
        </div>
      )}
    </footer>
  )
}

export default Footer
