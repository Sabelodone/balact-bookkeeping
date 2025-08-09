import React from "react"
import { Card, CardContent, CardDescription,  CardTitle } from "./ui/card"

import type { LucideIcon } from "lucide-react"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  gradientFrom: string
  gradientTo: string
  hoverColor: string
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon: Icon,
  title,
  description,
  features,
  gradientFrom,
  gradientTo,
  hoverColor,
}) => {
  return (
    <Card className="group relative overflow-hidden bg-white/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 rounded-3xl">
      {/* subtle hover overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${hoverColor} opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
        aria-hidden
      />

      {/* card content centered */}
      <div className="relative z-10 flex flex-col items-center text-center p-6 md:p-8">
        <div
          className={`w-16 h-16 bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-2xl flex items-center justify-center mb-4 shadow-md transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon className="h-8 w-8 text-white" />
        </div>

        <CardTitle className="text-xl md:text-2xl font-semibold text-teal-800 group-hover:text-teal-700 mb-2">
          {title}
        </CardTitle>

        <CardDescription className="text-sm md:text-base text-gray-700 mb-4 max-w-[34ch]">
          {description}
        </CardDescription>

        <CardContent className="px-0">
          <ul className="flex flex-wrap justify-center gap-2 mt-2">
            {features.map((feature, index) => (
              <li
                key={index}
                className="text-xs md:text-sm text-gray-700 bg-white/30 px-3 py-1 rounded-full shadow-sm"
              >
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
      </div>
    </Card>
  )
}

export default ServiceCard
