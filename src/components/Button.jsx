import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

export default function Button({ to, href, children, variant = 'primary', className = '', type, ...props }) {
  const ref = useRef(null)
  useMagnetic(ref, 0.28)
  const cls = `btn btn-${variant} ${className}`
  const inner = (
    <>
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <i aria-hidden="true"><ArrowUpRight size={15} /><ArrowUpRight size={15} /></i>
    </>
  )
  if (to) return <Link ref={ref} to={to} className={cls} {...props}>{inner}</Link>
  if (href) return <a ref={ref} href={href} className={cls} {...props}>{inner}</a>
  return <button ref={ref} type={type || 'button'} className={cls} {...props}>{inner}</button>
}
