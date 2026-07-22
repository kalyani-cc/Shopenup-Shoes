import Image from "next/image";
import Link from "next/link";
import HomeCategorySection from "@/components/products/HomeCategorySection";
import TopSaleSection from "@/components/products/TopSaleSection";
import HomeBlogSection from "@/components/blog/HomeBlogSection";
import NewsletterSection from "@/components/forms/NewsletterSection";

export default function IndexContent() {
  return (
    <>
      <section className="hero-slider-area position-relative">
        <div className="swiper hero-slider-container swiper-fade swiper-initialized swiper-horizontal swiper-pointer-events swiper-autoheight">
          <div
            className="swiper-wrapper"
            id="swiper-wrapper-38b33ff5a78f4d95"
            aria-live="polite"
          >
            <div
              className="swiper-slide hero-slide-item swiper-slide-duplicate swiper-slide-prev swiper-slide-duplicate-next"
              data-swiper-slide-index="1"
              role="group"
              aria-label="2 / 2"
            >
              <div className="container">
                <div className="row align-items-center position-relative">
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-content">
                      <h2 className="hero-slide-title">Facial Cream</h2>
                      <p className="hero-slide-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        ut aliquam, purus sit amet luctus venenatis.
                      </p>
                      <Link href="/product" className="btn btn-border-dark">
                        BUY NOW
                      </Link>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-thumb">
                      <Image
                        src="/images/home-page-img.png"
                        alt="Image"
                        width={200}
                        height={200}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-slide-text-shape">
                <Image
                  src="/images/home-page-img.png"
                  alt="Image"
                  width={200}
                  height={200}
                />
              </div>
              <div className="hero-slide-social-shape"></div>
            </div>
            <div
              className="swiper-slide hero-slide-item swiper-slide-visible swiper-slide-active"
              data-swiper-slide-index="0"
              role="group"
              aria-label="1 / 2"
            >
              <div className="container">
                <div className="row align-items-center position-relative">
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-content">
                      <h2 className="hero-slide-title">Men's Wool Runners</h2>
                      <p className="hero-slide-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        ut aliquam, purus sit amet luctus venenatis.
                      </p>
                      <Link href="/product" className="btn btn-border-dark">
                        BUY NOW
                      </Link>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-thumb">
                      <Image
                        src="/images/home-page-img.png"
                        alt="Image"
                        width={200}
                        height={200}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-slide-text-shape">
                {/* <Image
                  src="/images/modal-product.webp"
                  alt="Image"
                  width={200}
                  height={200}
                /> */}
              </div>
              <div className="hero-slide-social-shape"></div>
            </div>
            <div
              className="swiper-slide hero-slide-item swiper-slide-next swiper-slide-duplicate-prev"
              data-swiper-slide-index="1"
              role="group"
              aria-label="2 / 2"
            >
              <div className="container">
                <div className="row align-items-center position-relative">
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-content">
                      <h2 className="hero-slide-title">Facial Cream</h2>
                      <p className="hero-slide-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        ut aliquam, purus sit amet luctus venenatis.
                      </p>
                      <Link href="/product" className="btn btn-border-dark">
                        BUY NOW
                      </Link>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-thumb">
                      <Image
                        src="/images/modal-product.webp"
                        alt="Image"
                        width={200}
                        height={200}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-slide-text-shape">
                <Image
                  src="/images/modal-product.webp"
                  alt="Image"
                  width={200}
                  height={200}
                />
              </div>
              <div className="hero-slide-social-shape"></div>
            </div>
            <div
              className="swiper-slide hero-slide-item swiper-slide-duplicate swiper-slide-duplicate-active"
              data-swiper-slide-index="0"
              role="group"
              aria-label="1 / 2"
            >
              <div className="container">
                <div className="row align-items-center position-relative">
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-content">
                      <h2 className="hero-slide-title">CLEAN FRESH</h2>
                      <p className="hero-slide-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        ut aliquam, purus sit amet luctus venenatis.
                      </p>
                      <Link href="/product" className="btn btn-border-dark">
                        BUY NOW
                      </Link>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="hero-slide-thumb">
                      <Image
                        src="/images/modal-product.webp"
                        alt="Image"
                        width={200}
                        height={200}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-slide-text-shape">
                <Image
                  src="/images/modal-product.webp"
                  alt="Image"
                  width={200}
                  height={200}
                />
              </div>
              <div className="hero-slide-social-shape"></div>
            </div>
          </div>
          <div className="hero-slider-pagination swiper-pagination-fraction swiper-pagination-horizontal">
            <span className="swiper-pagination-current">01</span> /{" "}
            <span className="swiper-pagination-total">02</span>
          </div>
          <span
            className="swiper-notification"
            aria-live="assertive"
            aria-atomic="true"
          ></span>
        </div>
        <div className="hero-slide-social-media">
          <a
            href="https://www.pinterest.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-pinterest-p"></i>
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-twitter"></i>
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-facebook"></i>
          </a>
        </div>
      </section>
      <HomeCategorySection />
      <TopSaleSection />
      
      <HomeBlogSection />
      <section className="service-section">
        <div className="container pb-20 pt-20">
          <div className="row">
            <div className="col-md-4">
              <div className="service-item">
                <div className="text-2xl">
                  <i className="fa fa-undo" />
                </div>

                <h4>30 DAYS RETURN</h4>
                <p>Simply return it within 30 days for an exchange.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-item">
                <div className="text-2xl">
                  <i className="fa fa-truck" />
                </div>

                <h4>FREE US DELIVERY</h4>
                <p>On orders over $200!</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-item">
                <div className="text-2xl">
                  <i className="fa fa-phone" />
                </div>

                <h4>SUPPORT 24/7</h4>
                <p>Contact us 24 hours a day, 7 days a week</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
