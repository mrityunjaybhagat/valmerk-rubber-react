import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import Photo from './Photo'
import Button from './Button'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const headerRef = useRef(null)
  const productsRef = useRef(null)
  const productsButtonRef = useRef(null)
  const mobileButtonRef = useRef(null)
  const { pathname } = useLocation()
  const productsActive = pathname === '/products' || pathname.startsWith('/products/')

  function closeNavigation() {
    setOpen(false)
    setProductsOpen(false)
  }

  useEffect(() => {
    closeNavigation()
  }, [pathname])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeNavigation()
      } else if (productsRef.current && !productsRef.current.contains(event.target)) {
        setProductsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    return () => document.removeEventListener('pointerdown', handleOutsideClick)
  }, [])

  function handleEscape(event) {
    if (event.key !== 'Escape') return

    if (productsOpen) {
      event.preventDefault()
      setProductsOpen(false)
      productsButtonRef.current?.focus()
    } else if (open) {
      event.preventDefault()
      closeNavigation()
      mobileButtonRef.current?.focus()
    }
  }

  function handleProductsEnter(event) {
    if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
      setProductsOpen(true)
    }
  }

  function handleProductsLeave(event) {
    if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
      if (!productsRef.current?.contains(document.activeElement) ||
          document.activeElement === productsButtonRef.current) {
        setProductsOpen(false)
      }
    }
  }

  function handleProductsBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setProductsOpen(false)
    }
  }

  return (
    <header className="site-header" ref={headerRef} onKeyDown={handleEscape}>
      <div className="container header-inner">
        <Link
          className="brand"
          to="/"
          aria-label="VALMERK Rubber Industries home"
          onClick={closeNavigation}
        >
          <Photo source="logo" crop={[153, 122, 1925, 530]} alt="VALMERK Rubber Industries" />
        </Link>

        <nav className={`main-nav ${open ? 'nav-open' : ''}`} id="main-nav" aria-label="Main navigation">
          <NavLink end to="/" onClick={closeNavigation}>Home</NavLink>
          <NavLink to="/about" onClick={closeNavigation}>About</NavLink>

          <div
            ref={productsRef}
            className={`products-nav-item ${productsActive ? 'products-active' : ''}`}
            onPointerEnter={handleProductsEnter}
            onPointerLeave={handleProductsLeave}
            onBlur={handleProductsBlur}
          >
            <div className="products-nav-trigger">
              <NavLink end to="/products" className="products-nav-link" onClick={closeNavigation}>
                Products
              </NavLink>
              <button
                ref={productsButtonRef}
                type="button"
                className="products-nav-toggle"
                aria-label={productsOpen ? 'Close products submenu' : 'Open products submenu'}
                aria-expanded={productsOpen}
                aria-controls="products-submenu"
                onClick={() => setProductsOpen(value => !value)}
              >
                <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="products-submenu" id="products-submenu" hidden={!productsOpen}>
              <NavLink to="/products/crumb-rubber" onClick={closeNavigation}>
                Crumb Rubber
              </NavLink>
              <NavLink to="/products/recovered-steel-wire" onClick={closeNavigation}>
                Recovered Steel Wire
              </NavLink>
              <NavLink to="/products/textile-fibre" onClick={closeNavigation}>
                Textile Fibre
              </NavLink>
            </div>
          </div>

          <NavLink to="/contact" onClick={closeNavigation}>Contact</NavLink>
          <Button to="/enquiry" className="quote-button" onClick={closeNavigation}>Get Quote</Button>
        </nav>

        <button
          ref={mobileButtonRef}
          type="button"
          className="mobile-menu"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => {
            if (open) closeNavigation()
            else setOpen(true)
          }}
        >
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  )
}
