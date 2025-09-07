import {useState} from 'react';
import {AutoSkeleton} from 'react-auto-skeleton-loader';
import {Link, useNavigate, useParams} from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import {useGetProductsQuery} from '../redux/api/productApi';
import {useGetCategoriesQuery} from '../redux/api/categoriesApi';
import {useDispatch, useSelector} from 'react-redux';
import {addToCart, removeFromCart} from '../redux/slices/cartSlice';
import {addToWishlist, removeFromWishlist} from '../redux/slices/wishlistSlice';
import {toast} from 'sonner';

const ProductItem = ({product, isLoading}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {items: cartItems} = useSelector((state) => state.cart);
  const {items: wishlistItems} = useSelector((state) => state.wishlist);

  const isInCart = cartItems.some((p) => p.id === product.id);
  const isInWishlist = wishlistItems.some((p) => p.id === product.id);

  const handleCart = () => {
    if (isInCart) {
      dispatch(removeFromCart(product.id));
      toast.warning(`${product.title} removed from cart`);
    } else {
      dispatch(addToCart(product));
      toast.success(`${product.title} added to cart`);
    }
  };

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.warning(`${product.title} removed from wishlist`);
    } else {
      dispatch(addToWishlist(product));
      toast.success(`${product.title} added to wishlist`);
    }
  };

  return (
    <AutoSkeleton loading={isLoading}>
      <div className="col-12 col-lg-4 col-xl-4 mb-4 mb-sm-8">
        <div className="product-item product-st3-item">
          <div className="product-thumb">
            <Link className="d-block" to={`/product/${product.id}`}>
              <img
                src={product.image}
                style={{width: '100%', height: '350px'}}
                alt={product.title}
              />
            </Link>
            <span className="flag-new">new</span>

            <div className="product-action">
              <Link to={`/product/${product.id}`}>
                <button
                  type="button"
                  className="product-action-btn action-btn-quick-view"
                >
                  <i className="fa fa-expand" />
                </button>
              </Link>

              <button
                type="button"
                className={`product-action-btn action-btn-cart ${
                  isInCart
                    ? 'bg-danger text-white'
                    : 'btn-outline-danger bg-white'
                }`}
                onClick={handleCart}
              >
                <span>{isInCart ? 'Remove from Cart' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                className="product-action-btn action-btn-wishlist"
                onClick={handleWishlist}
              >
                <i
                  className={`fa ${
                    isInWishlist ? 'fa-heart text-danger' : 'fa-heart-o'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="product-info">
            <div className="product-rating">
              <div className="rating">
                <i>Category</i>
              </div>
              <div className="reviews">{product.category?.name}</div>
            </div>
            <h4 className="title">
              <Link to={`/product/${product.id}`}>{product.title}</Link>
            </h4>
            <div className="prices">
              <span className="price">
                PKR {product.price - product.discountPrice}
              </span>
              <span className="price-old">{product.price}</span>
            </div>
          </div>

          <div className="product-action-bottom">
            <button
              type="button"
              className="product-action-btn action-btn-wishlist"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <i className="fa fa-expand" />
            </button>

            <button
              type="button"
              className="product-action-btn action-btn-wishlist"
              onClick={handleWishlist}
            >
              <i
                className={`fa ${
                  isInWishlist ? 'fa-heart text-danger' : 'fa-heart-o'
                }`}
              />
            </button>

            <button
              type="button"
              className={`product-action-btn action-btn-cart ${
                isInCart
                  ? 'bg-danger text-white'
                  : 'btn-outline-danger bg-white'
              }`}
              onClick={handleCart}
            >
              <span>{isInCart ? 'Remove from Cart' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </AutoSkeleton>
  );
};

const CategoryList = ({categoriesData, productsData, category}) => (
  <ul className="product-widget-category">
    <li>
      <Link
        to="/products/all"
        className={category === 'all' ? 'fw-bold text-danger' : ''}
      >
        All <span>({productsData?.products?.length || 0})</span>
      </Link>
    </li>
    {categoriesData?.categories?.map((cat) => {
      const count =
        productsData?.products?.filter((p) => p.category.slug === cat.slug)
          .length || 0;
      const active = category === cat.slug;
      return (
        <li key={cat.id}>
          <Link
            to={`/products/${cat.slug}`}
            className={active ? 'fw-bold text-danger' : ''}
          >
            {cat.name} <span>({count})</span>
          </Link>
        </li>
      );
    })}
  </ul>
);

const ProductsList = () => {
  const {category} = useParams();
  const {data: categoriesData} = useGetCategoriesQuery();
  const {data: productsData, isLoading} = useGetProductsQuery();

  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(10000);
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredProducts = (productsData?.products || [])
    .filter((p) => category === 'all' || p.category.slug === category)
    .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => p.price - p.discountPrice <= priceRange);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 9, filteredProducts.length));
  };

  const handleShowLess = () => {
    setVisibleCount(9);
  };

  return (
    <main className="main-content">
      <PageTitle title="Products" />
      <section className="page-header-area pt-10 pb-9" data-bg-color="#FFF3DA">
        <div className="container">
          <div className="row">
            <div className="col-md-5">
              <div className="page-header-st3-content text-center text-md-start">
                <h2 className="page-header-title">All Products</h2>
              </div>
            </div>
            <div className="col-md-7">
              <h5 className="showing-pagination-results mt-5 mt-md-9 text-center text-md-end">
                Showing {displayedProducts.length} Results
              </h5>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="row justify-content-between flex-xl-row-reverse">
          <div className="col-xl-9">
            <div className="row g-3 g-sm-6">
              {displayedProducts.length > 0 ? (
                displayedProducts.map((product) => (
                  <ProductItem
                    key={product.id}
                    product={product}
                    isLoading={isLoading}
                  />
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  No products available
                </div>
              )}
            </div>
            {filteredProducts.length > 9 && (
              <div className="text-center mt-4 mb-8">
                {visibleCount < filteredProducts.length ? (
                  <button className="btn btn-danger" onClick={handleShowMore}>
                    Show More
                  </button>
                ) : (
                  <button
                    className="btn btn-secondary"
                    onClick={handleShowLess}
                  >
                    Show Less
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="col-xl-3">
            <div className="product-sidebar-widget">
              <div className="product-widget-search">
                <form onSubmit={(e) => e.preventDefault()} className="d-flex">
                  <input
                    type="search"
                    placeholder="Search Here"
                    className="form-control"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="btn btn-outline-secondary ms-2"
                  >
                    <i className="fa fa-search" />
                  </button>
                </form>
              </div>

              <div className="product-widget mt-4">
                <h4 className="product-widget-title">Price Filter</h4>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-100"
                  style={{
                    accentColor: '#ff6565',
                    height: '6px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}
                />
                <div className="d-flex justify-content-between mt-2">
                  <span style={{color: '#555', fontWeight: 500}}>PKR 0</span>
                  <span style={{color: '#ff6565', fontWeight: 600}}>
                    PKR {priceRange}
                  </span>
                </div>
              </div>

              <div className="product-widget mt-4">
                <h4 className="product-widget-title">Categories</h4>
                <CategoryList
                  categoriesData={categoriesData}
                  productsData={productsData}
                  category={category}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductsList;
