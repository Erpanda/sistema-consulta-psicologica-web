import { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
  className?: string
  href?: string
}

function Button({ children, type = 'button', disabled = false, onClick, className = '', href }: ButtonProps) {
  const styles = `
    w-fit flex justify-center py-3 px-4 rounded-xl
    bg-[#38BDF8] text-[#0F172A]
    text-sm font-bold
    hover:bg-[#299aca]
    active:scale-[0.99]
    transition-all
    focus:outline-none
    focus:ring-4
    focus:ring-[#38BDF8]/30
    cursor-pointer
    disabled:opacity-50
    ${className}
  `

  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={styles}>
      {children}
    </button>
  )
}

export default Button