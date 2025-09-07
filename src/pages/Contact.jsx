import PageTitle from '../components/PageTitle';

const Contact = () => {
  return (
    <main className="main-content">
      <PageTitle title="Contact" />
      <div className="offset-lg-12 col-lg-12 p-10 text-center">
        <h1 className="title">Get in Touch with Glam by Aasma</h1>
        <p className="m-0">
          Whether you have questions about our products or need beauty advice,
          our team is here to assist you. Reach out and let's create your
          perfect glam experience!
        </p>
        <div
          className="line-left-style mt-4 mb-1 mx-auto"
          style={{width: '60px'}}
        ></div>
      </div>

      <section className="section-space">
        <div className="container">
          <div className="contact-info">
            <div className="contact-info-item">
              <img
                className="icon"
                src="assets/images/icons/1.webp"
                width="30"
                height="30"
                alt="Icon"
              />
              <a href="tel://+11020303023">+11 0203 03023</a>
              <a href="tel://+11020303023">+11 0203 03023</a>
            </div>
            <div className="contact-info-item">
              <img
                className="icon"
                src="assets/images/icons/2.webp"
                width="30"
                height="30"
                alt="Icon"
              />
              <a href="mailto://example@demo.com">example@demo.com</a>
              <a href="mailto://demo@example.com">demo@example.com</a>
            </div>
            <div className="contact-info-item mb-0">
              <img
                className="icon"
                src="assets/images/icons/3.webp"
                width="30"
                height="30"
                alt="Icon"
              />
              <p>Sunset Beach, North Carolina(NC), 28468</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
