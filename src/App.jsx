import {Provider} from 'react-redux';
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import {PersistGate} from 'redux-persist/integration/react';
import {Toaster} from 'sonner';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Header from './components/Header';
import './global.css';
import About from './pages/About';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import DashboardCategoriesForm from './pages/Dashboard/Categories/Form';
import DashboardCategoriesList from './pages/Dashboard/Categories/List';
import DashboardProductsForm from './pages/Dashboard/Products/Form';
import DashboardProductsList from './pages/Dashboard/Products/List';
import DashboardProfile from './pages/Dashboard/Profile';
import Home from './pages/home';
import Login from './pages/Login';
import PageNotFound from './pages/NotFound';
import ProductDetail from './pages/ProductDetails';
import ProductList from './pages/ProductsList';
import Wishlist from './pages/Wishlist';
import {persistor, store} from './redux/store';
import ProtectedRoute from './components/ProtectedRoutes';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Toaster position="top-right" />
        <Router>
          <div className="wrapper">
            <BackToTop />
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products/:category" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<PageNotFound />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />}>
                  <Route
                    path="products/form"
                    element={<DashboardProductsForm />}
                  />
                  <Route path="products" element={<DashboardProductsList />} />
                  <Route
                    path="categories/form"
                    element={<DashboardCategoriesForm />}
                  />
                  <Route
                    path="categories"
                    element={<DashboardCategoriesList />}
                  />
                  <Route path="profile" element={<DashboardProfile />} />
                </Route>
              </Route>
            </Routes>
            <Footer />
          </div>
        </Router>
      </PersistGate>
    </Provider>
  );
}

export default App;
