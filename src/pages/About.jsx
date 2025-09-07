import PageTitle from '../components/PageTitle';

const funFacts = [
  {
    icon: 'assets/images/icons/funfact1.webp',
    number: '5000+',
    title: 'Happy Clients',
  },
  {
    icon: 'assets/images/icons/funfact2.webp',
    number: '250+',
    title: 'Successful Projects',
  },
  {
    icon: 'assets/images/icons/funfact3.webp',
    number: '1.5M+',
    title: 'Revenue Generated',
  },
];

const features = [
  {
    icon: 'assets/images/icons/feature1.webp',
    title: 'Expert Support',
    desc: 'Our dedicated support team is available 24/7 to assist you with any queries.',
  },
  {
    icon: 'assets/images/icons/feature2.webp',
    title: 'Certified Products',
    desc: 'All our cosmetics are certified for safety and quality, trusted worldwide.',
  },
  {
    icon: 'assets/images/icons/feature3.webp',
    title: 'Natural Ingredients',
    desc: 'We use natural and skin-friendly ingredients for all our beauty products.',
  },
];

const brands = [
  'assets/images/brand-logo/1.webp',
  'assets/images/brand-logo/2.webp',
  'assets/images/brand-logo/3.webp',
  'assets/images/brand-logo/4.webp',
];

const About = () => {
  return (
    <main className="main-content">
      <PageTitle title="About" />
      <section className="page-header-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7 col-lg-7 col-xl-5">
              <div className="page-header-content">
                <div className="title-img">
                  <img
                    src="assets/images/photos/about-title.webp"
                    alt="About"
                  />
                </div>
                <h2 className="page-header-title">We Are Glam by Aasma</h2>
                <h4 className="page-header-sub-title">
                  Your Trusted Beauty Destination
                </h4>
                <p className="page-header-desc">
                  At Glam by Aasma, we specialize in premium cosmetics and
                  skincare products designed to enhance your natural beauty. Our
                  mission is to provide quality, safe, and luxurious products
                  for everyone.
                </p>
              </div>
            </div>
            <div className="col-md-5 col-lg-5 col-xl-7">
              <div className="page-header-thumb">
                <img
                  src="assets/images/photos/about1.webp"
                  width="570"
                  height="669"
                  alt="About Glam by Aasma"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="funfact-area section-space">
        <div className="container">
          <div className="row mb-n6">
            {funFacts.map((fact, idx) => (
              <div key={idx} className="col-sm-6 col-lg-4 mb-6">
                <div className="funfact-item">
                  <div className="icon">
                    <img
                      src={fact.icon}
                      width="110"
                      height="110"
                      alt={fact.title}
                    />
                  </div>
                  <h2 className="funfact-number">{fact.number}</h2>
                  <h6 className="funfact-title">{fact.title}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0 mb-n1" style={{marginTop: '5rem'}}>
        <div className="container">
          <div className="about-content">
            <h2 className="title">Our Commitment to Quality</h2>
            <p className="desc">
              Glam by Aasma offers a curated collection of skincare, haircare,
              and cosmetic products that combine luxury with effectiveness.
              Every product is crafted to meet high standards, ensuring your
              beauty routine is both safe and indulgent. Discover the difference
              with our premium offerings that celebrate confidence and
              self-care.
            </p>
          </div>
        </div>
      </section>

      <div className="feature-area section-space">
        <div className="container">
          <div className="row mb-n9">
            {features.map((feature, idx) => (
              <div key={idx} className="col-md-6 col-lg-4 mb-8">
                <div className="feature-item">
                  <h5 className="title">
                    <img
                      className="icon"
                      src={feature.icon}
                      width="60"
                      height="60"
                      alt={feature.title}
                    />{' '}
                    {feature.title}
                  </h5>
                  <p className="desc">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
