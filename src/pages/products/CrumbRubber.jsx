import { ShieldCheck, Recycle, Layers3 } from 'lucide-react'
import ProductDetail from '../../components/ProductDetail'
export default function CrumbRubber() {
  return <ProductDetail
    name="Crumb Rubber" slug="crumb-rubber"
    description="High-quality recycled rubber granules produced from end-of-life tyres, with a focus on consistent size, purity and performance."
    features={[{icon:ShieldCheck,label:'Consistent Quality'},{icon:Recycle,label:'Recycled Material'},{icon:Layers3,label:'Versatile Applications'}]}
    uses={['Rubber moulded products','Playground & sports surfaces','Flooring & matting','Industrial rubber goods']}
    center={{source:'crumb',crop:[850,366,336,339]}}
    applications={[
      {label:'Rubber Tiles',source:'crumb',crop:[951,136,133,132]},
      {label:'Paver Blocks',source:'crumb',crop:[1190,238,143,142]},
      {label:'Rubber Flooring',source:'crumb',crop:[1278,457,140,138]},
      {label:'Gym Mats',source:'crumb',crop:[1182,676,141,140]},
      {label:'Playground Surfaces',source:'crumb',crop:[947,764,134,135]},
      {label:'Rubber Profiles',source:'crumb',crop:[717,679,138,137]},
      {label:'Anti-vibration Products',source:'crumb',crop:[620,461,140,136]},
      {label:'Rubber Sheets',source:'crumb',crop:[718,239,137,135]},
    ]}
    overview={[
      'Crumb rubber is a granular material obtained from the rubber fraction of end-of-life tyres. During tyre processing, steel and textile components are separated and rubber is reduced into particles suitable for further processing.',
      'The resulting material can be considered for a variety of manufacturing applications. Particle size, composition and the level of residual non-rubber material are important factors when selecting a suitable grade.',
      'For industrial buyers, we recommend sharing the intended end use, required particle size, quality criteria and expected volumes so the material can be evaluated against your requirements.'
    ]}
    specifications={[[ 'Material', 'Recycled tyre rubber granules' ],['Particle size / mesh','Confirm required size with sales team'],['Purity and composition','Subject to grade and agreed specification'],['Colour','Typically black'],['Packaging','Confirm available options when requesting a quote']]}
    applicationCopy={[
      ['Rubber flooring and tiles','Granules may be incorporated into bonded flooring and matting systems where appropriately designed for the intended performance.'],
      ['Playground and sports surfaces','Recycled rubber is used in some resilient surface systems. The complete surface must meet applicable performance and safety requirements.'],
      ['Industrial moulded goods','Suitable grades can be evaluated for rubber profiles, pavers and anti-vibration products through further formulation and processing.'],
    ]}
    packaging="Please tell us your preferred packaging, destination, grade and monthly requirement. Available quantities and shipment arrangements will be confirmed in the quotation."
  />
}
