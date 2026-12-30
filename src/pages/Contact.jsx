import { MapPin, Phone, Mail } from "lucide-react";
import PageHero from "../components/PageHero";
import EnquiryForm from "../components/EnquiryForm";
import { company } from "../config/company";
export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Get in touch with our team for product enquiries, samples or business collaborations."
      />
      <section className="section contact-area">
        <div className="container contact-grid">
          <div className="contact-intro">
            <h2>
              Reach Out to <strong>Us</strong>
            </h2>
            <span className="accent-line" />
            <p>
              We are here to help you with product details, quotations and any
              business requirements.
            </p>
            <div className="contact-list">
              <article>
                <div className="contact-icon">
                  <MapPin />
                </div>
                <div>
                  <h3>Our Address</h3>
                  <p>
                    {company.name}
                    <br />
                    {company.address || "Address to be confirmed"}
                  </p>
                </div>
              </article>
              <article>
                <div className="contact-icon">
                  <Phone />
                </div>
                <div>
                  <h3>Call Us</h3>
                  {company.phone ? (
                    <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                      {company.phone}
                    </a>
                  ) : (
                    <p>Phone number to be confirmed</p>
                  )}
                </div>
              </article>
              <article>
                <div className="contact-icon">
                  <Mail />
                </div>
                <div>
                  <h3>Email Us</h3>
                  {company.email ? (
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                  ) : (
                    <p>Email address to be confirmed</p>
                  )}
                </div>
              </article>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
