import { Recycle, Settings, Leaf, Target, Eye, Gem, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import FeatureList from '../components/FeatureList'
import Button from '../components/Button'
export default function About() {
  return <>
    <PageHero title="About Us" description="A recycling-driven manufacturer, transforming end-of-life tyres into reusable industrial materials." />
    <section className="container section split about-company">
      <div className="about-image-frame"><Photo source="about" crop={[56,339,510,345]} alt="Illustrative rubber recycling processing facility" /></div>
      <div><div className="eyebrow green">Our Company <span/></div><h2>VALMERK Rubber Industries</h2>
        <p>VALMERK Rubber Industries is a rubber recycling company focused on the recovery and processing of end-of-life tyres. Through recycling and material recovery, waste tyres can be transformed into valuable materials such as crumb rubber, recovered steel wire and textile fibre.</p>
        <FeatureList items={[{icon:Recycle,label:'Tyre Recycling'},{icon:Settings,label:'Material Processing'},{icon:Leaf,label:'Resource Recovery'}]}/>
      </div>
    </section>
    <section className="container pb-12">
      <div className="mission-grid">
        <article><Target/><div><h3>Our Mission</h3><p>To recycle end-of-life tyres responsibly and deliver useful materials that support a resource-efficient industry.</p></div></article>
        <article><Eye/><div><h3>Our Vision</h3><p>To be a trusted provider of recycled rubber and recovered materials, contributing to a circular economy.</p></div></article>
        <article><Gem/><div><h3>Our Values</h3><ul>{['Environmental responsibility','Quality and consistency','Transparent business practices','Long-term partnerships'].map(value=><li key={value}><CheckCircle2 size={17}/>{value}</li>)}</ul></div></article>
      </div>
    </section>
    <section className="section commitment">
      <div className="container split"><Photo source="about" crop={[0,958,550,354]} alt="End-of-life tyres and new plant growth" />
        <div><div className="eyebrow">Our Commitment <span/></div><h2>Towards a <br/><strong>Circular Economy</strong></h2><p>We believe in giving tyres a new life. By recovering useful resources from waste tyres, recycling can help reduce waste and support new industrial material applications.</p><Button to="/contact">Get in Touch</Button></div>
      </div>
    </section>
  </>
}
