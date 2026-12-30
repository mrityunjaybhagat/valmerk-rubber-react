import { Link2, Recycle, Boxes } from 'lucide-react'
import ProductDetail from '../../components/ProductDetail'
export default function RecoveredSteelWire() {
  return <ProductDetail
    name="Recovered Steel Wire" slug="recovered-steel-wire"
    description="Steel wire recovered from end-of-life tyres through material separation, suitable for further industrial recycling and processing."
    features={[{icon:Link2,label:'Steel Material'},{icon:Recycle,label:'Recyclable'},{icon:Boxes,label:'Industrial Use'}]}
    uses={['Ferrous scrap recycling','Steel melting and refining','Potential steel product manufacture','Secondary metal processing']}
    center={{source:'products',crop:[704,705,310,280]}}
    applications={[
      {label:'Steel Rebar',source:'applications',crop:[8,8,427,427]},
      {label:'Steel Wire',source:'applications',crop:[452,8,426,427]},
      {label:'Steel Billets',source:'applications',crop:[895,8,426,427]},
      {label:'Steel Mesh',source:'applications',crop:[1339,8,427,427]},
    ]}
    overview={[
      'Tyres contain steel cords and bead wires which provide strength and structure. These metals can be separated from the rubber fraction during recycling and recovered as a ferrous material stream.',
      'Recovered steel wire is a secondary raw material, rather than a finished wire product. It may require cleaning, sorting, compaction, melting or refining before it is suitable for another manufacturing process.',
      'The receiving processor should specify requirements such as residual rubber content, preferred dimensions, material handling and shipment format.'
    ]}
    specifications={[[ 'Material', 'Recovered ferrous tyre steel' ],['Form','Separated wire; confirm supply format'],['Residual rubber','Confirm acceptable limit and testing'],['Dimensions and composition','Subject to material evaluation'],['Packaging','To be agreed before dispatch']]}
    applicationCopy={[
      ['Ferrous metal recycling','Recovered wire can be evaluated by scrap processors and steel recycling operations.'],
      ['Steel production','After suitable preparation and refining, recovered metal can become a feedstock for new steel products.'],
      ['Downstream products','Rebar, wire, billets and mesh are illustrative outputs of further steel production, not finished products supplied by VALMERK.'],
    ]}
    packaging="Contact us with your required volume, destination and scrap acceptance criteria. We will confirm suitable preparation, packaging and supply arrangements."
  />
}
