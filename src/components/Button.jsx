import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
export default function Button({ to, children, outline = false, className = '', ...props }) {
  const classes = `button ${outline ? 'button-outline' : 'button-solid'} ${className}`
  return to
    ? <Link to={to} className={classes} {...props}>{children}<ArrowRight size={19} aria-hidden="true" /></Link>
    : <button className={classes} {...props}>{children}<ArrowRight size={19} aria-hidden="true" /></button>
}
