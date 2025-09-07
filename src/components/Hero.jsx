import {Link} from 'react-router-dom';

const heroSlides = [
  {
    title: 'ECLAT AMOUR INTENSITÉ',
    desc: 'A fresh floral fragrance with notes of mandarin, jasmine, and vanilla – perfect for women.',
    imgThumb: 'assets/images/slider/slider4.png',
    btnLink: '/products/all',
  },
];

const HeroSlider = () => {
  return (
    <section className="hero-two-slider-area position-relative">
      <div className="swiper hero-two-slider-container">
        <div className="swiper-wrapper">
          {heroSlides.map((slide, index) => (
            <div key={index} className="swiper-slide hero-two-slide-item">
              <div className="container">
                <div className="row align-items-center position-relative">
                  <div className="col-12 col-md-6">
                    <div className="hero-two-slide-content">
                      <div className="hero-two-slide-text-img">
                        <img
                          src="assets/images/slider/text-light.webp"
                          width={427}
                          height={232}
                          alt="Text Overlay"
                        />
                      </div>
                      <h2 className="hero-two-slide-title">{slide.title}</h2>
                      <p className="hero-two-slide-desc">{slide.desc}</p>
                      <div className="hero-two-slide-meta">
                        <Link
                          className="btn btn-border-primary"
                          to={slide.btnLink}
                        >
                          Explore Now
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="hero-two-slide-thumb">
                      <img
                        src={slide.imgThumb}
                        width={690}
                        height={690}
                        alt={slide.title}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-two-slider-pagination" />
      </div>
    </section>
  );
};

export default HeroSlider;
