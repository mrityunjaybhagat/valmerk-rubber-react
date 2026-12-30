import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
export default function Breadcrumb({ title, product = false }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb">
    <Link to="/">Home</Link><ChevronRight size={15} aria-hidden="true"/>
    {product && <><Link to="/products">Products</Link><ChevronRight size={15} aria-hidden="true"/></>}
    <span aria-current="page">{title}</span>
  </nav>
}
