import {LogOut, X} from 'lucide-react';
import {useDispatch, useSelector} from 'react-redux';
import {Link, useLocation} from 'react-router-dom';
import {clearUser} from '../redux/slices/authSlice';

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
];

const SidebarMenu = () => {
  const {pathname} = useLocation();
  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.user.isLoggedIn);

  const handleCloseMenu = () => {
    document.getElementsByClassName('sidebar-menu')[0].style.transform =
      'translateX(-100%)';
  };

  const handleLogout = () => {
    dispatch(clearUser());
    navigate('/login');
  };

  return (
    <>
      <div className="sidebar-menu">
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <img
            style={{width: '180px'}}
            src="assets/images/logo.png"
            alt="Logo"
          />
          <button
            onClick={handleCloseMenu}
            className="rounded-full hover:bg-gray-200"
            style={{
              backgroundColor: '#e63946',
              color: 'white',
              border: 'none',
              borderRadius: '20%',
            }}
          >
            <X size={18} />
          </button>
        </div>
        <nav className="mt-8">
          <ul style={{flexDirection: 'column'}}>
            {(userInfo ? dashboardNavLinks : navLinks).map(({to, label}) => (
              <Link to={to} onClick={handleCloseMenu}>
                <li
                  id="menu"
                  key={to}
                  className={pathname === to ? 'menu-active' : ''}
                >
                  {label}
                </li>
              </Link>
            ))}
          </ul>
          {userInfo && (
            <button
              onClick={handleLogout}
              className="btn flex items-center gap-1 text-red-500 hover:text-red-600 header-action-btn mt-10"
              style={{letterSpacing: '1px'}}
            >
              <LogOut size={18} /> Logout
            </button>
          )}
        </nav>
      </div>
    </>
  );
};

export default SidebarMenu;
