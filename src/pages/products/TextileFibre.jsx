import { Feather, Recycle, Layers3 } from 'lucide-react'
import ProductDetail from '../../components/ProductDetail'
export default function TextileFibre() {
  return <ProductDetail
    name="Textile Fibre" slug="textile-fibre"
    description="Textile fibres recovered from end-of-life tyres, with potential for further processing and suitable industrial material applications."
    features={[{icon:Feather,label:'Lightweight'},{icon:Recycle,label:'Recovered Fibre'},{icon:Layers3,label:'Material Reuse'}]}
    uses={['Recycled fibre composites','Industrial felt products','Sound-absorbing material systems','Further material recovery']}
    center={{source:'products',crop:[15,1038,312,311]}}
    applications={[
      {label:'Fibre Insulation',source:'applications',crop:[8,451,427,427]},
      {label:'Acoustic Panels',source:'applications',crop:[452,451,426,427]},
      {label:'Composite Boards',source:'applications',crop:[895,451,426,427]},
      {label:'Industrial Felt',source:'applications',crop:[1339,451,427,427]},
    ]}
    overview={[
      'Textile fibres are used in tyre construction as reinforcement. When tyres are recycled, textile material can be separated from the rubber and steel components.',
      'Recovered tyre fibre may contain rubber residue and mixed fibre types. It is important to establish the composition, contamination level and physical properties before selecting a particular end use.',
      'Further processing and testing may allow this material to be considered for selected composite products, felt and other industrial material applications.'
    ]}
    specifications={[[ 'Material', 'Recovered tyre textile fibre' ],['Composition','Mixed fibres; confirm composition'],['Residual rubber content','Subject to material evaluation'],['Fibre length / moisture','Confirm required acceptance criteria'],['Packaging','To be agreed with buyer']]}
    applicationCopy={[
      ['Composite materials','Recovered fibre may be evaluated as a component in composite material formulations after appropriate preparation.'],
      ['Industrial felt and acoustic materials','Potential uses depend on fibre quality, processing methods and finished product performance testing.'],
      ['Insulation products','Any insulation use requires evaluation of relevant fire, thermal and material safety requirements; images show possible downstream products, not confirmed grades.'],
    ]}
    packaging="Share the intended use, required fibre condition, delivery location and expected quantity. Supply specifications and packaging will be agreed with the buyer."
  />
}
