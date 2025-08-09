import type React from "react"
import ServiceCard from "./ServiceCard"
import { Target } from "lucide-react"
import { Calculator, FileText, TrendingUp, PieChart, Shield, Users } from "lucide-react"

const Services: React.FC = () => {
  const services = [
    {
      icon: Calculator,
      title: "Strategic Bookkeeping",
      description: "Transform your financial data into actionable insights with our intelligent bookkeeping solutions",
      features: ["Real-time Financial Tracking", "Automated Reconciliation", "Performance Analytics"],
      gradientFrom: "from-lime-400",
      gradientTo: "to-lime-600",
      hoverColor: "from-lime-400/10",
    },
    {
      icon: FileText,
      title: "Tax Optimization",
      description: "Maximize your savings with our advanced tax strategies and seamless SARS compliance",
      features: ["Strategic Tax Planning", "Automated Submissions", "Audit Protection"],
      gradientFrom: "from-yellow-400",
      gradientTo: "to-yellow-600",
      hoverColor: "from-yellow-400/10",
    },
    {
      icon: TrendingUp,
      title: "Growth Analytics",
      description: "Unlock your business potential with data-driven insights and predictive financial modeling",
      features: ["Predictive Forecasting", "Cash Flow Optimization", "Investment Guidance"],
      gradientFrom: "from-teal-400",
      gradientTo: "to-teal-600",
      hoverColor: "from-teal-400/10",
    },
    {
      icon: PieChart,
      title: "Executive Reporting",
      description: "Make informed decisions with comprehensive dashboards and executive-level financial reports",
      features: ["Interactive Dashboards", "Custom KPI Tracking", "Automated Insights"],
      gradientFrom: "from-purple-400",
      gradientTo: "to-purple-600",
      hoverColor: "from-purple-400/10",
    },
    {
      icon: Shield,
      title: "Compliance Shield",
      description: "Stay ahead of regulations with our proactive compliance monitoring and risk management",
      features: ["Regulatory Monitoring", "Risk Assessment", "Deadline Management"],
      gradientFrom: "from-rose-400",
      gradientTo: "to-rose-600",
      hoverColor: "from-rose-400/10",
    },
    {
      icon: Users,
      title: "Smart Payroll",
      description: "Streamline your workforce management with intelligent payroll processing and HR integration",
      features: ["Automated Processing", "Employee Self-Service", "Compliance Tracking"],
      gradientFrom: "from-indigo-400",
      gradientTo: "to-indigo-600",
      hoverColor: "from-indigo-400/10",
    },
  ]

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-lime-50/50 to-teal-50/50"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-gradient-to-r from-lime-100 to-teal-100 rounded-full px-6 py-3 mb-6">
            <Target className="h-5 w-5 text-teal-700 mr-2" />
            <span className="text-teal-800 font-semibold">Our Expertise</span>
          </div>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-teal-800 to-teal-600 bg-clip-text text-transparent mb-6">
            Premium Financial Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of business finance with our innovative solutions designed to accelerate your success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
