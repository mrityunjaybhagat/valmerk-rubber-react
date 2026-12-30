import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from './Photo'
import { company } from '../config/company'
export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div>
        <Link to="/" className="footer-brand" aria-label="Home"><Photo source="logo" crop={[153,122,1925,530]} alt="VALMERK Rubber Industries" /></Link>
        <p>Turning end-of-life tyres into valuable materials for a circular economy.</p>
      </div>
      <div><h3>Company</h3><Link to="/about">About Us</Link><Link to="/products">Our Products</Link><Link to="/contact">Contact Us</Link></div>
      <div><h3>Products</h3><Link to="/products/crumb-rubber">Crumb Rubber</Link><Link to="/products/recovered-steel-wire">Recovered Steel Wire</Link><Link to="/products/textile-fibre">Textile Fibre</Link></div>
      <div><h3>Work with us</h3><p>Discuss your material and supply requirements.</p><Link to="/enquiry" className="footer-enquiry">Send an Enquiry <ArrowUpRight size={16}/></Link>
        {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} VALMERK Rubber Industries.</span><div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms & Conditions</Link></div></div>
  </footer>
}
