import ContactFormSection from "@/components/contact/ContactFormSection";
import {
  FaFacebookF,
  FaTwitter,
  FaVimeoV,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function ContactContent() {
  return (
    <>
    <section className="contact-page-section">
      <div className="contact-page-container">
        <div className="contact-page-header">
          <h2>GET IN TOUCH</h2>
          <p>
            Please enter the details of your request. A member of our support
            staff will respond as soon as possible.
          </p>
        </div>

        <div className="row contact-page-row">
          <div className="col-lg-8">
            <div className="contact-form-wrapper">
              <ContactFormSection />
            </div>
          </div>

          <div className="col-lg-4">
            <div className="contact-details">
              <p>
                <strong>Address:</strong> 123 Suspendis matti, Visaosang Building
                VST District, NY Accums, North American
              </p>

              <p>
                <strong>Email:</strong> support@domain.com
              </p>

              <p>
                <strong>Call Us:</strong> (012)-345-67890
              </p>

              <p className="opening-time">
                <strong>Opening time:</strong> Our store has re-opened for
                shopping, exchanges every day <b>11am to 7pm</b>
              </p>

              <div className="contact-social-icons">
                <a href="#" aria-label="Facebook">
                  <FaFacebookF />
                </a>

                <a href="#" aria-label="Twitter">
                  <FaTwitter />
                </a>

                <a href="#" aria-label="Vimeo">
                  <FaVimeoV />
                </a>

                <a href="#" aria-label="Instagram">
                  <FaInstagram />
                </a>

                <a href="#" aria-label="YouTube">
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

       {/* MAP SECTION */}
       <section className="contact-map-section">
        <iframe
          src="https://www.google.com/maps?q=New+York&output=embed"
          title="Store Location"
          loading="lazy"
          allowFullScreen
        />
      </section>


  </>
  );
}