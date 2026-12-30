import { ShieldCheck, MessagesSquare, Handshake } from 'lucide-react'
import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'
export default function Enquiry() {
  return <>
    <PageHero title="Enquiry" description="Tell us about your requirement so we can discuss a suitable material and quotation." />
    <section className="section contact-area"><div className="container contact-grid">
      <div className="contact-intro"><h2>Let's Discuss<br/> Your <strong>Requirement</strong></h2><span className="accent-line"/><p>Whether you need product details, samples or a customised supply, share your requirements with us.</p>
        <div className="support-list">
          <article><div className="contact-icon"><ShieldCheck/></div><div><h3>Genuine Response</h3><p>Direct business communication</p></div></article>
          <article><div className="contact-icon"><MessagesSquare/></div><div><h3>Product Support</h3><p>Technical and application discussions</p></div></article>
          <article><div className="contact-icon"><Handshake/></div><div><h3>Business Collaboration</h3><p>Long-term and bulk supply enquiries</p></div></article>
        </div>
      </div><EnquiryForm full/>
    </div></section>
  </>
}
