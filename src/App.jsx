import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Enquiry from './pages/Enquiry'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import CrumbRubber from './pages/products/CrumbRubber'
import RecoveredSteelWire from './pages/products/RecoveredSteelWire'
import TextileFibre from './pages/products/TextileFibre'
import NotFound from './pages/NotFound'
const routeNames = {'/':'Rubber Recycling & Material Recovery','/about':'About Us','/products':'Products','/products/crumb-rubber':'Crumb Rubber','/products/recovered-steel-wire':'Recovered Steel Wire','/products/textile-fibre':'Textile Fibre','/contact':'Contact Us','/enquiry':'Enquiry','/privacy-policy':'Privacy Policy','/terms-and-conditions':'Terms & Conditions'}
function PageEffects() {
  const {pathname,hash}=useLocation()
  useEffect(()=>{
    document.title = `${routeNames[pathname] || 'Page not found'} | VALMERK Rubber Industries`
    if(hash){document.getElementById(hash.slice(1))?.scrollIntoView()}else{window.scrollTo(0,0)}
  },[pathname,hash])
  return null
}
export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><PageEffects/><a href="#main-content" className="skip-link">Skip to content</a><Header/><main id="main-content"><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/products" element={<Products/>}/>
    <Route path="/products/crumb-rubber" element={<CrumbRubber/>}/>
    <Route path="/products/recovered-steel-wire" element={<RecoveredSteelWire/>}/>
    <Route path="/products/textile-fibre" element={<TextileFibre/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/enquiry" element={<Enquiry/>}/>
    <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
    <Route path="/terms-and-conditions" element={<Terms/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></BrowserRouter>
}
