import {Link} from 'react-router-dom';

const infoLinks = [
  {title: 'Home', path: '/'},
  {title: 'Products', path: '/products'},
  {title: 'About', path: '/about'},
  {title: 'Contact', path: '/contact'},
  {title: 'Wishlist', path: '/Wishlist'},
  {title: 'Cart', path: '/cart'},
];

const socialLinks = [
  {icon: 'fa-twitter', url: 'https://twitter.com/'},
  {icon: 'fa-facebook', url: 'https://www.facebook.com/'},
  {icon: 'fa-pinterest-p', url: 'https://www.pinterest.com/'},
];

const Footer = () => {
  return (
    <footer className="footer-area mt-10">
      <div className="footer-main">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-4">
              <div className="widget-item">
                <div className="widget-about">
                  <Link className="widget-logo" to="/">
                    <img
                      src="https://res.cloudinary.com/doiugxccx/image/upload/v1757224998/products/ys3xmuird9folygaongl.png"
                      width={250}
                      height={68}
                      alt="Logo"
                    />
                  </Link>
                  <p className="desc">
                    Discover the finest beauty products curated for skincare,
                    haircare, and fragrance enthusiasts. Quality products you
                    can trust.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-5 mt-md-0 mt-9">
              <div className="widget-item">
                <h4 className="widget-title">Information</h4>
                <ul className="widget-nav">
                  {infoLinks.map((link, idx) => (
                    <li key={idx}>
                      <Link to={link.path}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-md-6 col-lg-3 mt-lg-0 mt-6">
              <div className="widget-item">
                <h4 className="widget-title">Follow Us</h4>
                <div className="widget-social">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className={`fa ${social.icon}`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container pt-0 pb-0">
          <div className="footer-bottom-content text-center">
            <p className="copyright">
              © {new Date().getFullYear()} Glam By Aasma. All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
