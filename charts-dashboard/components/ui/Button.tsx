import type React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "destructive"
  size?: "default" | "icon" | "small" | "large"
}

export function Button({ children, className = "", variant = "default", size = "default", ...props }: ButtonProps) {
  const getVariantClass = () => {
    switch (variant) {
      case "outline":
        return "button--outline"
      case "destructive":
        return "button--destructive"
      default:
        return ""
    }
  }

  const getSizeClass = () => {
    switch (size) {
      case "icon":
        return "button--icon"
      case "small":
        return "button--small"
      case "large":
        return "button--large"
      default:
        return ""
    }
  }

  const variantClass = getVariantClass()
  const sizeClass = getSizeClass()

  return (
    <button {...props} className={`button ${variantClass} ${sizeClass} ${className}`.trim()}>
      {children}
    </button>
  )
}