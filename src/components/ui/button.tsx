// In ./ui/button.tsx

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'ghost'
  className?: string
  children?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({ size = 'md', variant = 'default', className = '', children, ...props }) => {
  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-6 py-2',
    lg: 'px-10 py-4 text-lg',
  }
  const variantClasses = {
    default: 'bg-blue-600 text-white',
    outline: 'border border-blue-600 text-blue-600 bg-transparent',
    ghost: 'bg-transparent text-blue-600',
  }
  const combinedClasses = `${sizeClasses[size]} ${variantClasses[variant]} ${className}`

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  )
}
