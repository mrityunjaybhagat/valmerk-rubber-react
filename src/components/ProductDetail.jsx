import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Breadcrumb from './Breadcrumb'
import Button from './Button'
import Photo from './Photo'
import FeatureList from './FeatureList'
import QuoteBanner from './QuoteBanner'

function ApplicationsOrbit({ name, center, applications }) {
  return <figure className="orbit-figure">
    <div className="orbit" aria-label={`Potential applications of ${name}`}>
      <div className="orbit-track"/>
      <div className="orbit-center"><Photo {...center} alt={name}/></div>
      {applications.map((app, i) => {
        const angle = (i / applications.length) * Math.PI * 2 - Math.PI / 2
        const left = 50 + 36 * Math.cos(angle)
        const top = 48 + 36 * Math.sin(angle)
        return <div className="orbit-item" key={app.label} style={{left:`${left}%`,top:`${top}%`}}>
          <Photo source={app.source} crop={app.crop} alt={app.label} className="orbit-image"/>
          <span>{app.label}</span>
        </div>
      })}
    </div>
    <figcaption>Illustrative downstream applications; suitability depends on material grade and further processing.</figcaption>
  </figure>
}

export default function ProductDetail({ name, slug, description, features, uses, center, applications, overview, specifications, applicationCopy, packaging }) {
  return <>
    <section className="container product-detail-top">
      <div className="detail-copy">
        <Breadcrumb title={name} product/>
        <h1>{name}</h1>
        <span className="accent-line"/>
        <p className="detail-intro">{description}</p>
        <FeatureList items={features}/>
        <div className="key-applications"><h2>Key Applications</h2><ul>{uses.map(use=><li key={use}><CheckCircle2 size={21} fill="currentColor" stroke="white"/><span>{use}</span></li>)}</ul></div>
        <Button to={`/enquiry?product=${slug}`}>Enquire Now</Button>
      </div>
      <ApplicationsOrbit name={name} center={center} applications={applications}/>
    </section>
    <div className="detail-nav"><div className="container"><a href="#overview">Overview</a><a href="#specifications">Specifications</a><a href="#applications">Applications</a><a href="#supply">Packaging & Supply</a></div></div>
    <div className="container product-detail-body">
      <section id="overview" className="detail-section"><h2>Product Overview</h2>{overview.map(p=><p key={p}>{p}</p>)}</section>
      <section id="specifications" className="detail-section"><h2>Technical Specifications</h2><p>Contact us to confirm the grade and specification appropriate to your application.</p><dl className="spec-table">{specifications.map(([field,value])=><div key={field}><dt>{field}</dt><dd>{value}</dd></div>)}</dl></section>
      <section id="applications" className="detail-section"><h2>Industrial Applications</h2>{applicationCopy.map(([title,copy])=><div className="application-copy" key={title}><h3>{title}</h3><p>{copy}</p></div>)}</section>
      <section id="supply" className="detail-section"><h2>Packaging & Supply</h2><p>{packaging}</p><div className="detail-actions"><Button to={`/enquiry?product=${slug}`}>Request a Quote</Button><Link to="/products" className="text-link">View all products</Link></div></section>
    </div>
    <QuoteBanner/>
  </>
}
