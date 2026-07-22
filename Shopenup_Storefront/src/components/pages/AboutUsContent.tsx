import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaBorderAll, FaCartArrowDown, FaUser } from "react-icons/fa";

export default function AboutUsContent() {
  return (
    <>
      <section className="about-mission-area py-5">
        <div className="container-fluid about-container">
          <div className="text-center mb-5">
            <p className="about-mission-subtitle mb-3">
              Learn More About Our Design!
            </p>

            <h2 className="about-mission-title">
              Our Mission? We Bring Harmony And Practicality Into Great Designs
              For Everyone
            </h2>
          </div>

          <div className="about-content-wrapper">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-8">
                <div className="about-mission-image">
                  <Image
                    src="/images/about-page/about-us-1.png"
                    alt="Running lifestyle"
                    fill
                    className="object-fit-cover"
                  />
                </div>
              </div>

              <div className="col-lg-4">
                <div className="about-mission-image">
                  <Image
                    src="/images/about-page/about-us-2.png"
                    alt="Active lifestyle"
                    fill
                    className="object-fit-cover"
                  />
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-12">
                <div className="about-mission-description">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Etiam consequat ut ex vel finibus. Nunc eget molestie purus.
                    Fusce imperdiet pulvinar est, eget fermentum nisi.
                  </p>

                  <p>
                    Maecenas congue metus id turpis iaculis mattis. Sed
                    pellentesque id arcu id scelerisque. Ut ullamcorper rutrum
                    justo, at blandit eros maximus ut. Integer non tincidunt
                    justo.
                  </p>

                  <p>
                    Maecenas congue metus id turpis iaculis mattis. Sed
                    pellentesque id arcu id scelerisque. Ut ullamcorper rutrum
                    justo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-we-work-section">
        <div className="how-we-work-container">
          <div className="how-we-work-header text-center">
            <p className="how-we-work-subtitle">How We Work</p>

            <h2 className="how-we-work-title">
              We Give You The Power To Create Spaces
              <br />
              That Are Just Right For You
            </h2>
          </div>

          <div className="row g-5 how-we-work-row">
            <div className="col-md-4">
              <div className="work-item text-center">
                <FaBorderAll className="text-2xl m-5" />

                <h3 className="work-title">Choose A Theme</h3>

                <p className="work-description">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                  consequat ut ex vel finibus. Nunc eget molestie purus.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="work-item text-center">
                <FaCartArrowDown className="text-2xl m-5" />

                <h3 className="work-title">Add Products</h3>

                <p className="work-description">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                  consequat ut ex vel finibus. Nunc eget molestie purus.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="work-item text-center">
                <FaUser className="text-2xl m-5" />

                <h3 className="work-title">Start Selling</h3>

                <p className="work-description">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                  consequat ut ex vel finibus. Nunc eget molestie purus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="why-choose-container">
          <div className="row align-items-center why-choose-row">
            <div className="col-lg-6">
              <div className="why-choose-content">
                <h3>Why Choose Us ?</h3>

                <p>
                  Maecenas congue metus id turpis iaculis mattis. Sed
                  pellentesque id arcu id scelerisque. Ut ullamcorper rutrum
                  justo, at blandit eros maximus ut. Integer non tincidunt
                  justo, rhoncus Aenean venenatis sed purus ac sollicitudin.
                  Nulla mauris risus, commodo et luctus rutrum, lobortis sed
                  mauris.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="why-choose-image">
                <Image
                  src="/images/about-page/about-us-3.png"
                  alt="Why Choose Us"
                  fill
                />
              </div>
            </div>
          </div>

          <div className="row align-items-center why-choose-row">
            <div className="col-lg-6">
              <div className="why-choose-image">
                <Image
                  src="/images/about-page/about-us-4.png"
                  alt="Trusted Online Shopping"
                  fill
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="why-choose-content">
                <h3>Trusted Online Shopping</h3>

                <p>
                  Maecenas congue metus id turpis iaculis mattis. Sed
                  pellentesque id arcu id scelerisque. Ut ullamcorper rutrum
                  justo, at blandit eros maximus ut. Integer non tincidunt
                  justo, rhoncus Aenean venenatis sed purus ac sollicitudin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stores-system-section">
  <div className="stores-system-container">
    <div className="stores-system-header text-center">
      <p>Our Locations</p>
      <h2>Stores System</h2>
    </div>

    <div className="row g-4">
      <div className="col-md-6 col-lg-4">
        <div className="store-item">
          <div className="store-image">
            <Image
              src="/images/about-page/about-store1.png"
              alt="Los Angeles Store"
              fill
            />
          </div>

          <div className="store-content">
            <h3>Los Angeles</h3>
            <p>3123 Canis Heights Drive, Marina, CA 90071</p>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="store-item">
          <div className="store-image">
            <Image
              src="/images/about-page/about-store2.png"
              alt="New York Store"
              fill
            />
          </div>

          <div className="store-content">
            <h3>New York</h3>
            <p>1904 James Street, Rochester, NY 14604</p>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="store-item">
          <div className="store-image">
            <Image
              src="/images/about-page/about-store3.png"
              alt="California Store"
              fill
            />
          </div>

          <div className="store-content">
            <h3>California</h3>
            <p>3605 Martha Street, Phoenix, AZ 86040</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
