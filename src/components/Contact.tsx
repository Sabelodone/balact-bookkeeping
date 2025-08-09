"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "Why Balact?",
    answer:
      "Balact is your trusted financial partner, combining expert knowledge with innovative technology to help your business thrive.",
  },
  {
    question: "How does it work?",
    answer:
      "We assess your current financial position, implement tailored bookkeeping and tax strategies, and provide ongoing support to optimize your finances.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Our pricing is transparent and customized based on your business size and needs, ensuring you get value without surprises.",
  },
  {
    question: "Does the fixed monthly fee change?",
    answer: "No, our fixed monthly fee remains consistent unless your service requirements significantly change.",
  },
  {
    question: "Does Balact perform independent reviews?",
    answer:
      "Yes, we conduct regular independent reviews to ensure accuracy and compliance in all financial reports.",
  },
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    phone: "",
    services: [] as string[],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (formData.phone && !/^[\d\s+\-()]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (service: string) => {
    setFormData((prev) => {
      const services = prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({}); // clear previous errors

    try {
      const response = await fetch("https://formspree.io/f/mpwlyndb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          budget: formData.budget,
          phone: formData.phone,
          services: formData.services.join(", "),
          message: formData.message,
          _replyto: formData.email,
          _subject: `New Contact from ${formData.name} - Balact Website`,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        const errMsg = errData?.error || "Form submission failed";
        throw new Error(errMsg);
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        budget: "",
        phone: "",
        services: [],
        message: "",
      });
    } catch (error: any) {
      setErrors({ form: error.message || "Failed to send message. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const servicesList = ["Bookkeeping", "Accounting", "Tax", "Payroll", "Controlship", "CFO"];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white to-teal-50 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-teal-800 mb-4"
          >
            Contact Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Get in touch today — Please fill in the details below and we will contact you within 24
            hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4 hover:bg-white/50 p-4 rounded-xl transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-lime-400 to-lime-600 rounded-xl flex items-center justify-center shadow flex-shrink-0">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                     <h3 className="font-semibold text-lg text-gray-800">Direct Line</h3>

                    <a 
                      href="tel:+27872651345" 
                      className="block text-gray-700 hover:text-teal-700 transition"
                    >
                      +27 87 265 1345
                    </a>

                <p className="text-sm text-gray-500 mt-1">Mon – Fri, 9AM – 6PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4 hover:bg-white/50 p-4 rounded-xl transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow flex-shrink-0">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">Email</h3>
                <a href="mailto:info@balact.co.za" className="text-gray-700 hover:text-teal-700 transition">
                  info@balact.co.za
                </a>
                <p className="text-sm text-gray-500 mt-1">Replies within 2 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4 hover:bg-white/50 p-4 rounded-xl transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow flex-shrink-0">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">Office</h3>
                <address className="text-gray-700 leading-relaxed not-italic">
                  Oakdene Parks, Oakdene,
                  <br /> Johannesburg, 2190
                </address>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Follow Us</h3>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/share/1BBhMYtxHH/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Balact on Facebook"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-teal-900 transition px-3 py-2 rounded-lg hover:bg-teal-50"
                >
                  <Facebook className="w-5 h-5" /> <span className="hidden sm:inline">Facebook</span>
                </a>

                <a
                  href="https://www.instagram.com/balact_bookkeeping?igsh=ZmV2Z3Z3ZGxqMG51"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Balact on Instagram"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-teal-900 transition px-3 py-2 rounded-lg hover:bg-teal-50"
                >
                  <Instagram className="w-5 h-5" /> <span className="hidden sm:inline">Instagram</span>
                </a>

                <a
                  href="https://www.linkedin.com/company/balact-bookkeeping-service/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Balact on LinkedIn"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-teal-900 transition px-3 py-2 rounded-lg hover:bg-teal-50"
                >
                  <Linkedin className="w-5 h-5" /> <span className="hidden sm:inline">LinkedIn</span>
                </a>

                <a
                  href="https://x.com/balact_trading?s=21"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Balact on Twitter"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-teal-900 transition px-3 py-2 rounded-lg hover:bg-teal-50"
                >
                  <Twitter className="w-5 h-5" /> <span className="hidden sm:inline">Twitter</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <Card className="bg-white/90 backdrop-blur-md shadow-2xl border-0 rounded-3xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
              <CardHeader className="p-6 md:p-8 bg-gradient-to-r from-teal-800 to-teal-700 text-white">
                <CardTitle className="text-2xl font-bold">Get in Touch</CardTitle>
                <CardDescription className="text-teal-100 mt-1">
                  Fill out the form and we'll respond within 24 hours.
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6 md:p-8">
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                        y: -40,
                        x: "-50%",
                        left: "50%",
                        position: "absolute",
                        zIndex: 50,
                      }}
                      animate={{
                        opacity: 1,
                        scale: [1, 1.05, 1],
                        y: 0,
                        rotate: [0, 2, -2, 0],
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        y: -20,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "backOut",
                        // use tween for multi-keyframes so framer-motion doesn't throw
                        scale: { type: "tween" },
                        rotate: { type: "tween", duration: 0.8 },
                      }}
                      className="mb-6 rounded-lg bg-emerald-50 border-2 border-emerald-300 text-emerald-800 px-6 py-4 text-sm flex items-start gap-2 shadow-lg"
                    >
                      <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-bold text-emerald-900">Thank you for your message!</p>
                        <p>We've received your enquiry and will respond shortly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={errors.name ? "border-red-500" : ""}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      required
                    />
                    {errors.name && (
                      <p id="name-error" className="text-red-500 text-xs mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? "border-red-500" : ""}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      required
                    />
                    {errors.email && (
                      <p id="email-error" className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Company</label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Budget</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    >
                      <option value="">Select your budget</option>
                      <option value="Less than R2 000">Less than R2 000</option>
                      <option value="R2 000 - R5 000">R2 000 - R5 000</option>
                      <option value="R5 000 - R10 000">R5 000 - R10 000</option>
                      <option value="More than R10 000">More than R10 000</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? "border-red-500" : ""}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="text-sm font-medium text-gray-700 mb-1">
                      Services Interested In
                    </legend>
                    <div className="flex flex-wrap gap-3">
                      {servicesList.map((service) => (
                        <label
                          key={service}
                          className="inline-flex items-center gap-2 cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            name="services"
                            value={service}
                            checked={formData.services.includes(service)}
                            onChange={() => handleCheckboxChange(service)}
                            className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                          />
                          <span className="text-gray-700">{service}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                    {/* Restored original message field */}
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="What can we help you with?"
                      rows={4}
                      className="w-full"
                    />
                  </div>

                  {errors.form && (
                    <p className="text-red-500 text-sm text-center mt-2">{errors.form}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-teal-800 to-teal-700 hover:from-teal-700 hover:to-teal-600 text-yellow-300 font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-teal-800 mb-4">Need More Information?</h3>
          <p className="text-gray-600 mb-6">Frequently Asked Questions</p>
          <ul className="space-y-4">
            {faqData.map(({ question, answer }, index) => {
              const isOpen = index === openFAQ;
              return (
                <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left flex justify-between items-center text-gray-700 hover:text-teal-700 transition"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    type="button"
                  >
                    <span>{question}</span>
                    <svg
                      className={`w-5 h-5 text-teal-600 transform transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { opacity: 1, height: "auto" },
                          collapsed: { opacity: 0, height: 0 },
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden text-gray-600 mt-2"
                      >
                        <p>{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
