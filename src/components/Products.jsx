import {AutoSkeleton} from 'react-auto-skeleton-loader';
import {Link} from 'react-router-dom';
import {useGetProductsQuery} from '../redux/api/productApi';
import {useDispatch, useSelector} from 'react-redux';
import {addToCart, removeFromCart} from '../redux/slices/cartSlice';
import {addToWishlist, removeFromWishlist} from '../redux/slices/wishlistSlice';
import {toast} from 'sonner';

const Products = () => {
  const dispatch = useDispatch();
  const {isLoading, data} = useGetProductsQuery();
  const cart = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.wishlist.items);

  const products = (data?.products || []).slice(0, 6).map((product) => ({
    id: product.id,
    title: product.title,
    desc: product.description,
    img: product.image,
    price: product.price,
    discountPrice: product.discountPrice,
    category: product.category.name,
  }));

  const isInCart = (id) => cart.some((item) => item.id === id);
  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const handleCart = (product) => {
    if (isInCart(product.id)) {
      dispatch(removeFromCart(product.id));
      toast.warning(`${product.title} removed from cart`);
    } else {
      dispatch(addToCart(product));
      toast.success(`${product.title} added to cart`);
    }
  };

  const handleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      dispatch(removeFromWishlist(product.id));
      toast.warning(`${product.title} removed from wishlist`);
    } else {
      dispatch(addToWishlist(product));
      toast.success(`${product.title} added to wishlist`);
    }
  };

  return products.length ? (
    <section className="section-space pt-0" style={{marginTop: '6rem'}}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-title">
              <h2 className="title">Best Products</h2>
              <p className="m-0">
                Explore our premium selection of beauty products curated for
                your lifestyle and daily needs.
              </p>
            </div>
          </div>
        </div>

        <div className="row mb-n4 mb-sm-n10 g-3 g-sm-6">
          {products.map((product) => (
            <div key={product.id} className="col-12 col-lg-4 mb-4 mb-sm-9">
              <AutoSkeleton loading={isLoading}>
                <div className="product-item product-st2-item">
                  <div className="product-thumb">
                    <Link className="d-block" to={`/product/${product.id}`}>
                      <img
                        src={product.img}
                        style={{height: '450px', width: '100%'}}
                        alt={product.title}
                      />
                    </Link>
                    <span className="flag-new">new</span>
                  </div>
                  <div className="product-info">
                    <div className="product-rating">
                      <div className="rating">
                        <i>Category</i>
                      </div>
                      <div className="reviews">{product.category || ''}</div>
                    </div>
                    <h4 className="title">
                      <Link to={`/product/${product.id}`}>{product.title}</Link>
                    </h4>
                    <div className="prices">
                      <span className="price">
                        PKR{' '}
                        {product.discountPrice
                          ? product.discountPrice.toFixed(2)
                          : product.price.toFixed(2)}
                      </span>
                      {product.discountPrice && (
                        <span className="price-old">
                          PKR {product.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <div className="product-action d-flex align-items-center">
                      <button
                        type="button"
                        className={`product-action-btn action-btn-cart ${
                          isInCart(product.id)
                            ? 'bg-danger text-white'
                            : 'btn-outline-danger'
                        }`}
                        onClick={() => handleCart(product)}
                      >
                        {isInCart(product.id)
                          ? 'Remove from Cart'
                          : 'Add to Cart'}
                      </button>
                      <Link to={`/product/${product.id}`}>
                        <button
                          type="button"
                          className="product-action-btn action-btn-quick-view ms-2"
                        >
                          <i className="fa fa-expand" />
                        </button>
                      </Link>
                      <button
                        type="button"
                        className="product-action-btn action-btn-wishlist ms-2"
                        onClick={() => handleWishlist(product)}
                      >
                        <i
                          className={
                            isInWishlist(product.id)
                              ? 'fa fa-heart text-danger'
                              : 'fa fa-heart-o'
                          }
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </AutoSkeleton>
            </div>
          ))}
        </div>
      </div>
    </section>
  ) : null;
};

export default Products;
