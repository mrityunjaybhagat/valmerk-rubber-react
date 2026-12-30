import Photo from './Photo'
import Button from './Button'
export default function QuoteBanner() {
  return <section className="quote-banner">
    <Photo source="products" crop={[0,1370,340,166]} className="quote-photo" alt="Tyre tread close-up" />
    <div className="container quote-inner">
      <div className="quote-title"><span className="eyebrow">Get in touch</span><h2>Need product specifications or a custom requirement?</h2><p>Contact us about product details, samples and quotations.</p></div>
      <Button to="/enquiry">Get Quote</Button>
    </div>
  </section>
}
