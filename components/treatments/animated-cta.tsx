"use client"

import "./animated-cta.css"

interface AnimatedCtaProps {
  text: string
  href?: string
  type?: "button" | "submit"
  disabled?: boolean
  loadingText?: string
  className?: string
  showArrow?: boolean
  variant?: "primary" | "light" | "white"
  onClick?: () => void
}

export default function AnimatedCta({
  text,
  href,
  type,
  disabled,
  loadingText,
  className = "",
  showArrow = true,
  variant = "primary",
  onClick,
}: AnimatedCtaProps) {
  const letters = text.split("")
  const step = 0.02

  const vc =
    variant === "light"
      ? "cta-var-light"
      : variant === "white"
        ? "cta-var-white"
        : ""
  const cls = `cta-animated ${vc} ${className}`.replace(/\s+/g, " ").trim()

  const face = (
    <span className="cta-face">
      {disabled && loadingText ? loadingText : text}
      {showArrow && !(disabled && loadingText) && (
        <span
          className="material-symbols-outlined text-[18px]"
          aria-hidden="true"
        >
          arrow_forward
        </span>
      )}
    </span>
  )

  const reveal = (
    <span className="cta-reveal" aria-hidden="true">
      {letters.map((ch, i) => (
        <span key={i} style={{ transitionDelay: `${i * step}s` }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
      {showArrow && (
        <span
          className="ml-2"
          style={{ transitionDelay: `${letters.length * step}s` }}
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </span>
      )}
    </span>
  )

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {face}
        {reveal}
      </a>
    )
  }

  return (
    <button
      type={type || "button"}
      disabled={disabled}
      className={cls}
      onClick={onClick}
    >
      {face}
      {reveal}
    </button>
  )
}
