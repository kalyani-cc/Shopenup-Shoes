import Link from "next/link";
import BrancyNewsletterForm from "@/components/forms/BrancyNewsletterForm";

export default function Footer() {
  return (
    <footer className="custom-footer">
      <div className="custom-footer-main">
        <div className="container">
          <div className="row">
            {/* Contact */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-widget">
                <h4 className="footer-heading">CONTACT US</h4>

                <p className="footer-description">
                  Morbi ullamcorper ligula sit amet efficitur pellentesque.
                  Aliquam ornare quam tellus ultricies molestie tortor.
                </p>

                <div className="footer-contact-item">
                  <i className="fa fa-phone" />
                  <p>
                    <strong>HOTLINE: +0123 456 789</strong>
                  </p>
                </div>

                <div className="footer-contact-item">
                  <i className="fa fa-envelope-o" />
                  <p>info@example.com</p>
                </div>

                <div className="footer-contact-item">
                  <i className="fa fa-clock-o" />
                  <p>Monday till Friday 10 to 6 EST</p>
                </div>
              </div>
            </div>

            {/* Company */}
            <div className="col-lg-3 col-md-6">
              <div className="footer-widget">
                <h4 className="footer-heading">COMPANY</h4>

                <ul className="footer-links">
                  <li>
                    <Link href="/about-us">About Us</Link>
                  </li>
                  <li>
                    <Link href="/blogs">Our Blog</Link>
                  </li>
                  
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                  <li>
                    <Link href="/product">Shop</Link>
                  </li>
                  <li>
                    <Link href="/account-login">Login</Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-lg-5 col-md-12">
              <div className="footer-widget footer-newsletter">
                <h4 className="footer-heading">NEWSLETTER</h4>

                <p className="newsletter-description">
                  Get 15% off your first purchase! Plus, be the first to know
                  about sales, new product launches and exclusive offers!
                </p>

                <div className="footer-newsletter-form">
                  <BrancyNewsletterForm
                    inputId="footer-newsletter-email"
                    placeholder="Your Email Address"
                  />
                </div>

                <div className="footer-social">
                  <a href="#" aria-label="Facebook">
                    <i className="fa fa-facebook" />
                  </a>

                  <a href="#" aria-label="Instagram">
                    <i className="fa fa-instagram" />
                  </a>

                  <a href="#" aria-label="Behance">
                    <i className="fa fa-behance" />
                  </a>

                  <a href="#" aria-label="YouTube">
                    <i className="fa fa-youtube-play" />
                  </a>

                  <a href="#" aria-label="Dribbble">
                    <i className="fa fa-dribbble" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="custom-footer-bottom">
        <div className="container">
          <div className="footer-bottom-wrapper">
            <p>Copyright © 2026 Shopenup. All Rights Reserved.</p>

            <div className="footer-payment">
              <span>VISA</span>
              <span>MasterCard</span>
              <span>AMEX</span>
              <span>PayPal</span>
              <span>RuPay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}