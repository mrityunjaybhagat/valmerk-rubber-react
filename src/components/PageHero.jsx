import Photo from './Photo'
import Breadcrumb from './Breadcrumb'
export default function PageHero({ title, description, plain = false, light = false, eyebrow }) {
  return <section className={`page-hero ${plain ? 'page-hero-plain' : light ? 'page-hero-light' : 'page-hero-dark'}`}>
    {!plain && <><Photo source={light ? 'products' : 'contact'} crop={light ? [460,80,564,245] : [670,98,866,273]} className="page-hero-image" /><div className="page-hero-mask"/></>}
    <div className="container page-hero-content">
      {eyebrow ? <div className="eyebrow">{eyebrow}<span/></div> : <Breadcrumb title={title} />}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {!light && <span className="accent-line"/>}
    </div>
  </section>
}
