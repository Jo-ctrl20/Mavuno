const baseClasses =
  'inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[44px] rounded font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-dark',
  secondary: 'border border-primary bg-surface text-primary hover:bg-primary-light',
}

export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <a className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}
