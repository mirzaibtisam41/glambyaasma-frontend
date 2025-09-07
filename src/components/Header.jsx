import {Menu, LogOut, Heart, ShoppingCart, User2} from 'lucide-react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {useSelector, useDispatch} from 'react-redux';
import {clearUser} from '../redux/slices/authSlice';
import SidebarMenu from './SideMenu';

const navLinks = [
  {to: '/', label: 'Home'},
  {to: '/about', label: 'About'},
  {to: '/products/all', label: 'Products'},
  {to: '/contact', label: 'Contact'},
];

const dashboardNavLinks = [
  {to: '/dashboard/products', label: 'Products'},
  {to: '/dashboard/products/form', label: 'Add Product'},
  {to: '/dashboard/categories', label: 'Categories'},
  {to: '/dashboard/categories/form', label: 'Add Category'},
  // {to: '/dashboard/profile', label: 'Profile'},
];

const Header = () => {
  const {pathname} = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.user.isLoggedIn);

  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const cartCount = useSelector((state) => state.cart.items.length);

  const handleLogout = () => {
    dispatch(clearUser());
    navigate('/login');
  };

  const handleOpenMenu = () => {
    document.getElementsByClassName('sidebar-menu')[0].style.transform =
      'translateX(0)';
  };

  return (
    <header className="header-area sticky-header">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-5 col-sm-6 col-lg-3">
            <div className="header-logo">
              <Link to="/">
                <img
                  style={{width: '225px'}}
                  src="https://res.cloudinary.com/doiugxccx/image/upload/v1757224998/products/ys3xmuird9folygaongl.png"
                  alt="Logo"
                />
              </Link>
            </div>
          </div>

          <div className="col-lg-6 d-none d-lg-block">
            <nav className="header-navigation">
              <ul className="main-nav justify-content-start">
                {(userInfo ? dashboardNavLinks : navLinks).map(
                  ({to, label}) => (
                    <li key={to} className={pathname === to ? 'active' : ''}>
                      <Link to={to}>{label}</Link>
                    </li>
                  )
                )}
              </ul>
            </nav>
          </div>

          <div className="col-7 col-sm-6 col-lg-3">
            <div className="header-action justify-content-end">
              {userInfo ? (
                <button
                  onClick={handleLogout}
                  className="btn flex items-center gap-1 text-red-500 hover:text-red-600"
                  style={{letterSpacing: '1px'}}
                >
                  <LogOut size={18} /> Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/wishlist"
                    className="header-action-btn"
                    title="Wishlist"
                  >
                    <span className="badge">{wishlistCount}</span>
                    <Heart />
                  </Link>
                  <Link to="/cart" className="header-action-btn" title="Cart">
                    <span className="badge">{cartCount}</span>
                    <ShoppingCart />
                  </Link>
                  <Link
                    to="/login"
                    className="header-action-btn"
                    title="Account"
                  >
                    <User2 />
                  </Link>
                </>
              )}

              <button
                onClick={handleOpenMenu}
                className="header-menu-btn"
                type="button"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <SidebarMenu />
    </header>
  );
};

export default Header;
