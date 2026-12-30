import { CircleDot, Layers3, Recycle, Link2, Boxes, Feather, ShieldCheck, CircleCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import FeatureList from '../components/FeatureList'
import Photo from '../components/Photo'
import Button from '../components/Button'
import QuoteBanner from '../components/QuoteBanner'
export default function Products() {
  return <>
    <PageHero light eyebrow="Our Products" title={<>Recycled Materials<br/> for a Circular Future</>} description="High-quality recycled rubber and other recovered materials for diverse industrial applications." />
    <section className="product-row">
      <Photo source="products" crop={[0,326,513,343]} alt="Crumb rubber granules and close-up" className="product-row-photo"/>
      <div className="product-row-content">
        <h2>Crumb Rubber</h2><p>High-quality recycled rubber granules produced from end-of-life tyres, with a focus on size, purity and performance.</p>
        <FeatureList items={[{icon:CircleDot,label:'Durable'},{icon:Layers3,label:'Versatile'},{icon:Recycle,label:'Recycled'}]}/>
        <div className="button-group"><Button to="/products/crumb-rubber" outline>View Product</Button><Button to="/enquiry?product=crumb-rubber">Enquire Now</Button></div>
      </div>
    </section>
    <section className="product-row alternate">
      <Photo source="products" crop={[516,674,508,337]} alt="Recovered steel wire and close-up" className="product-row-photo"/>
      <div className="product-row-content">
        <h2>Recovered Steel Wire</h2><p>Steel wire recovered from end-of-life tyres through material separation, suitable for appropriate industrial recycling and reuse.</p>
        <FeatureList items={[{icon:Link2,label:'Steel Material'},{icon:Recycle,label:'Recyclable'},{icon:Boxes,label:'Industrial Use'}]}/>
        <div className="button-group"><Button to="/products/recovered-steel-wire" outline>View Product</Button><Button to="/enquiry?product=recovered-steel-wire">Enquire Now</Button></div>
      </div>
    </section>
    <section className="product-row">
      <Photo source="products" crop={[0,1014,511,354]} alt="Recovered textile fibre and close-up" className="product-row-photo"/>
      <div className="product-row-content">
        <h2>Textile Fibre</h2><p>Versatile textile fibres recovered from tyres, with potential for reuse in suitable industrial and manufacturing applications.</p>
        <FeatureList items={[{icon:ShieldCheck,label:'Recovered Fibre'},{icon:Feather,label:'Lightweight'},{icon:CircleCheck,label:'Recycled Material'}]}/>
        <div className="button-group"><Button to="/products/textile-fibre" outline>View Product</Button><Button to="/enquiry?product=textile-fibre">Enquire Now</Button></div>
      </div>
    </section>
    <QuoteBanner/>
  </>
}
