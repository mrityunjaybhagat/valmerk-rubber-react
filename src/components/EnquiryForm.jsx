import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Download } from 'lucide-react'
import Button from './Button'
import { company } from '../config/company'
const products = [
  ['crumb-rubber','Crumb Rubber'],
  ['recovered-steel-wire','Recovered Steel Wire'],
  ['textile-fibre','Textile Fibre'],
]
function Field({ label, required = false, className = '', children }) {
  return <label className={'field ' + className}><span>{label}{required && <span className="required"> *</span>}</span>{children}</label>
}
export default function EnquiryForm({ full = false }) {
  const [params] = useSearchParams()
  const selected = params.get('product')
  const [interests,setInterests] = useState(products.some(([id])=>id===selected) ? [selected] : [])
  const [status,setStatus] = useState(null)
  const [draft,setDraft] = useState(null)
  const [busy,setBusy] = useState(false)
  useEffect(()=>{setInterests(products.some(([id])=>id===selected)?[selected]:[]);setDraft(null);setStatus(null)},[selected])
  const endpoint = full ? company.enquiryEndpoint : company.contactEndpoint
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const values = Object.fromEntries(new FormData(e.currentTarget))
    if (full && !interests.length) {
      setStatus({error:true,message:'Please select at least one product of interest.'});return
    }
    const payload = {...values, products: full ? interests : values.product ? [values.product] : []}
    delete payload.product
    delete payload.selected_products
    setStatus(null)
    if (!endpoint) {
      setDraft(payload)
      setStatus({message:'Your enquiry draft is ready. Online submission is not configured yet; download the draft to keep a copy.'})
      return
    }
    setBusy(true)
    try {
      const response = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)})
      if (!response.ok) throw new Error('Request failed')
      setStatus({message:'Thank you. Your enquiry has been submitted.'});setDraft(null)
      e.target.reset();setInterests([])
    } catch {
      setStatus({error:true,message:'We could not send your enquiry. Please try again or use the contact details.'})
    } finally {setBusy(false)}
  }
  const download = () => {
    const txt = Object.entries(draft).map(([key,val])=>`${key.replaceAll('_',' ')}: ${Array.isArray(val)?val.join(', '):val}`).join('\n')
    const url = URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}))
    const a = document.createElement('a');a.href=url;a.download='valmerk-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <h2>{full?'Send an':'Send Us an'} <strong>Enquiry</strong></h2><span className="accent-line"/>
    <div className="form-grid">
      <Field label="Full Name" required><input name="name" placeholder="Enter your name" required autoComplete="name"/></Field>
      <Field label="Company Name"><input name="company" placeholder="Enter company name" autoComplete="organization"/></Field>
      <Field label="Email Address" required><input name="email" type="email" placeholder="Enter your email" required autoComplete="email"/></Field>
      <Field label="Phone Number" required><input name="phone" type="tel" placeholder="Enter phone number" required autoComplete="tel"/></Field>
      {full ? <>
        <fieldset className="field full-width">
          <legend>Product of Interest <span className="required">*</span></legend>
          <div className="product-checks">{products.map(([id,label])=><label key={id}><input type="checkbox" name="selected_products" value={id} checked={interests.includes(id)} onChange={e=>setInterests(old=>e.target.checked?[...old,id]:old.filter(p=>p!==id))}/>{label}</label>)}</div>
        </fieldset>
        <Field label="Quantity (MT / Month)"><input name="quantity" type="number" min="0.001" step="any" placeholder="Enter required quantity"/></Field>
        <Field label="Country / City"><input name="location" placeholder="Enter location"/></Field>
      </> : <Field label="Product Interest" className="full-width"><select name="product" defaultValue=""><option value="">Select product</option>{products.map(([id,label])=><option key={id} value={id}>{label}</option>)}<option value="other">Other enquiry</option></select></Field>}
      <Field label={full?'Message / Requirement':'Message'} required className="full-width"><textarea name="message" required rows="4" placeholder="Tell us about your requirement, quantity or any specific details..."/></Field>
    </div>
    {!endpoint && <p className="form-note">Preview mode: the form prepares an enquiry draft; it does not send or store your information.</p>}
    <Button type="submit" disabled={busy}>{busy?'Sending…':endpoint?(full?'Submit Enquiry':'Send Message'):'Prepare Enquiry'}</Button>
    {status && <div role={status.error?'alert':'status'} className={`form-status ${status.error?'form-error':''}`}>{status.message}</div>}
    {draft && <button type="button" className="button button-outline mt-3" onClick={download}>Download enquiry <Download size={18}/></button>}
  </form>
}
