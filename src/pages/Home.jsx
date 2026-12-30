import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Photo from '../components/Photo'
import Button from '../components/Button'
import './Home.css'

export default function Home() {
  return <>
    <section className="home-hero">
      <Photo source="home" crop={[749,116,923,589]} className="home-hero-image" alt="Recycled tyre rubber granules falling from an industrial conveyor" />
      <div className="home-hero-mask"/>
      <div className="container home-hero-content">
        <div className="eyebrow">Rubber Recycling &amp; Material Recovery <span/></div>
        <h1>Turning End-of-Life<br className="desktop-break"/> Tyres into <strong>Valuable Materials</strong></h1>
        <p>We recycle end-of-life tyres into high-quality rubber<br className="desktop-break"/> and other recovered materials for a circular economy.</p>
        <Button to="/products">Our Products</Button>
      </div>
    </section>
    <section className="product-strip" aria-label="Our recycled materials">
      <div className="container strip-inner">
        <Link to="/products/crumb-rubber"><Photo source="home" crop={[69,761,187,116]} alt="Crumb rubber granules"/><span>Crumb<br/> Rubber</span></Link>
        <Link to="/products/recovered-steel-wire"><Photo source="home" crop={[448,758,199,124]} alt="Recovered steel wire"/><span>Recovered<br/> Steel</span></Link>
        <Link to="/products/textile-fibre"><Photo source="home" crop={[867,760,183,119]} alt="Recovered textile fibres"/><span>Textile<br/> Fibres</span></Link>
        <Link to="/products"><Photo source="home" crop={[1230,764,185,118]} alt="Rubber-derived materials"/><span>Other Rubber<br/> Derived Materials</span></Link>
      </div>
    </section>
    <div className="home-premium">
      {/* Company introduction */}
      <section className="container hp-intro" aria-labelledby="home-about-title">
        <div className="hp-intro-image">
          <Photo source="about" crop={[67,350,492,329]}
            alt="Illustrative tyre material recovery facility" />
        </div>
        <div className="hp-intro-copy">
          <div className="hp-kicker">About VALMERK</div>
          <h2 id="home-about-title">Creating value from materials once considered <span>waste.</span></h2>
          <p>VALMERK Rubber Industries focuses on the recovery and processing of end-of-life tyres. By giving rubber, steel and textile fibres another use, we help keep valuable materials in circulation.</p>
          <p>Our approach connects tyre recycling with the needs of industrial customers, supporting a more resource-efficient future.</p>
          <Button to="/about" outline>About Us</Button>
        </div>
      </section>

      {/* Visual material recovery flow */}
      <section className="hp-recovery" aria-labelledby="home-recovery-title">
        <div className="container">
          <div className="hp-section-heading">
            <div>
              <div className="hp-kicker">Material Recovery</div>
              <h2 id="home-recovery-title">From used tyres<br/> to new possibilities.</h2>
            </div>
            <p>End-of-life tyres contain valuable materials that can be separated, processed and put back into use.</p>
          </div>
          <div className="hp-process-flow">
            <article className="hp-process-stage">
              <div className="hp-process-media">
                <Photo source="products" crop={[650,80,374,245]} alt="Close-up of tyre tread" />
              </div>
              <h3>End-of-life tyres</h3>
              <p>Recover useful material from tyres that have reached the end of their service life.</p>
            </article>
            <div className="hp-flow-arrow" aria-hidden="true"><ArrowRight size={23}/></div>
            <article className="hp-process-stage">
              <div className="hp-process-media">
                <Photo source="home" crop={[910,116,762,589]} alt="Illustrative conveyor processing recycled rubber" />
              </div>
              <h3>Material separation</h3>
              <p>Separate the rubber, steel and textile components into distinct material streams.</p>
            </article>
            <div className="hp-flow-arrow" aria-hidden="true"><ArrowRight size={23}/></div>
            <article className="hp-process-stage">
              <div className="hp-process-media hp-output-media">
                <Link to="/products/crumb-rubber">
                  <Photo source="home" crop={[69,761,187,116]} alt="Crumb rubber granules"/>
                  <span>Rubber</span>
                </Link>
                <Link to="/products/recovered-steel-wire">
                  <Photo source="home" crop={[448,758,199,124]} alt="Recovered tyre steel"/>
                  <span>Steel</span>
                </Link>
                <Link to="/products/textile-fibre">
                  <Photo source="home" crop={[867,760,183,119]} alt="Recovered textile fibres"/>
                  <span>Fibre</span>
                </Link>
              </div>
              <h3>Recovered materials</h3>
              <p>Explore new industrial applications for the separated materials through suitable further processing.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Editorial catalogue preview */}
      <section className="container hp-products" aria-labelledby="home-products-title">
        <div className="hp-section-heading">
          <div>
            <div className="hp-kicker">Our Products</div>
            <h2 id="home-products-title">Recycled materials.<br/> Practical applications.</h2>
          </div>
          <Link className="hp-text-link" to="/products">Explore all products <ArrowUpRight size={20} aria-hidden="true"/></Link>
        </div>
        <div className="hp-catalogue">
          <Link to="/products/crumb-rubber" className="hp-product hp-product-featured">
            <div className="hp-product-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/home-crumb-applications.webp`}
                alt="Crumb rubber granules surrounded by illustrative applications: rubber tiles, paver blocks, flooring, gym mats, playground surfaces, rubber profiles, anti-vibration products and rubber sheets."
                width={997}
                height={811}
                loading="lazy"
                decoding="async"
                className="hp-applications-image"
              />
            </div>
            <div className="hp-product-body">
              <div>
                <h3>Crumb Rubber</h3>
                <p>Recycled rubber granules for a variety of industrial uses.</p>
              </div>
              <span className="hp-product-arrow" aria-hidden="true"><ArrowUpRight size={22}/></span>
            </div>
          </Link>

          <Link to="/products/recovered-steel-wire" className="hp-product hp-product-compact">
            <div className="hp-product-photo">
              <Photo source="products" crop={[680,710,344,280]} alt="Close-up of recovered steel wire"/>
            </div>
            <div className="hp-product-body">
              <div>
                <h3>Recovered Steel Wire</h3>
                <p>Steel recovered during the processing of end-of-life tyres.</p>
              </div>
              <span className="hp-product-arrow" aria-hidden="true"><ArrowUpRight size={22}/></span>
            </div>
          </Link>

          <Link to="/products/textile-fibre" className="hp-product hp-product-compact">
            <div className="hp-product-photo">
              <Photo source="products" crop={[0,1040,312,294]} alt="Close-up of recovered textile fibre"/>
            </div>
            <div className="hp-product-body">
              <div>
                <h3>Textile Fibre</h3>
                <p>Recovered fibres for suitable material recovery applications.</p>
              </div>
              <span className="hp-product-arrow" aria-hidden="true"><ArrowUpRight size={22}/></span>
            </div>
          </Link>
        </div>
      </section>

      {/* Homepage-only enquiry call to action */}
      <section className="hp-contact-section" aria-labelledby="home-contact-title">
        <div className="container hp-contact">
          <div className="hp-contact-copy">
            <div className="hp-kicker">Get in touch</div>
            <h2 id="home-contact-title">Let's discuss your material requirements.</h2>
            <p>Contact us about product grades, samples, specifications and industrial supply enquiries.</p>
            <div className="hp-contact-actions">
              <Button to="/enquiry">Get Quote</Button>
              <Link className="hp-text-link" to="/contact">Contact Us <ArrowUpRight size={18} aria-hidden="true"/></Link>
            </div>
          </div>
          <div className="hp-contact-image">
            <Photo source="products" crop={[30,1370,230,166]} alt="Detailed tyre tread texture"/>
          </div>
        </div>
      </section>
    </div>
  </>
}
