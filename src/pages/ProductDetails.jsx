import {Link, useParams} from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import {AutoSkeleton} from 'react-auto-skeleton-loader';
import {useGetProductsQuery} from '../redux/api/productApi';
import ProductQuantity from './ProductQuantity';
import {useDispatch, useSelector} from 'react-redux';
import {addToCart, removeFromCart} from '../redux/slices/cartSlice';
import {addToWishlist, removeFromWishlist} from '../redux/slices/wishlistSlice';
import {useState, useEffect} from 'react';
import {toast} from 'sonner';

const ProductDetail = () => {
  const {id} = useParams();
  const dispatch = useDispatch();

  const {items: cartItems} = useSelector((state) => state.cart);
  const {items: wishlistItems} = useSelector((state) => state.wishlist);

  const {product, isLoading} = useGetProductsQuery(undefined, {
    selectFromResult: ({data, isLoading}) => ({
      product: data?.products?.find((p) => p.id === id),
      isLoading,
    }),
  });

  const cartProduct = cartItems.find((p) => p.id === product?.id);
  const [quantity, setQuantity] = useState(
    cartProduct ? cartProduct.quantity : 1
  );

  useEffect(() => {
    if (cartProduct) {
      setQuantity(cartProduct.quantity);
    }
  }, [cartProduct]);

  const isInCart = cartItems.some((p) => p.id === product?.id);
  const isInWishlist = wishlistItems.some((p) => p.id === product?.id);

  const handleCart = () => {
    if (!product) return;
    if (isInCart) {
      dispatch(removeFromCart(product.id));
      toast.warning(`${product.title} removed from cart`);
      setQuantity(1);
    } else {
      dispatch(addToCart({...product, quantity}));
      toast.success(`${product.title} added to cart (x${quantity})`);
    }
  };

  const handleWishlist = () => {
    if (!product) return;
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.warning(`${product.title} removed from wishlist`);
    } else {
      dispatch(addToWishlist(product));
      toast.success(`${product.title} added to wishlist`);
    }
  };

  const handleQuantityChange = (newQty) => {
    setQuantity(newQty);
    if (isInCart) {
      dispatch(addToCart({...product, quantity: newQty}));
      toast.success(`Quantity updated to ${newQty}`);
    }
  };

  if (!product) {
    return (
      <main className="main-content">
        <PageTitle title="Product Not Found" />
        <div className="container text-center py-10">
          <p>Sorry, the product you are looking for does not exist.</p>
          <Link to="/products" className="btn btn-primary mt-3">
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content">
      <PageTitle title="Product Detail" />
      <section className="page-header-area pt-10 pb-9" data-bg-color="#FFF3DA">
        <div className="container">
          <div className="row">
            <div className="col-md-5">
              <div className="page-header-st3-content text-center text-md-start">
                <h2 className="page-header-title">Product Detail</h2>
              </div>
            </div>
            <div className="col-md-7">
              <h5 className="showing-pagination-results mt-5 mt-md-9 text-center text-md-end">
                Showing Single Product
              </h5>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <AutoSkeleton loading={isLoading}>
          <div className="row product-details">
            <div className="col-lg-6">
              <div className="product-details-thumb">
                <img
                  src={product.image || ''}
                  style={{width: '570px', height: '693px'}}
                  alt="Product"
                />
                <span className="flag-new">new</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="product-details-content">
                <h5 className="product-details-collection">
                  Premium collection
                </h5>
                <h3 className="product-details-title">{product.title || ''}</h3>
                <div className="product-details-review mb-7">
                  <div className="product-review-icon">
                    <i>Category</i>
                  </div>
                  <button type="button" className="product-review-show">
                    {product.category.name || ''}
                  </button>
                </div>
                <p className="mb-7">{product.description || ''}</p>

                <ProductQuantity
                  quantity={quantity}
                  setQuantity={handleQuantityChange}
                  disabled={!isInCart}
                />

                <div
                  className="product-details-action"
                  style={{flexDirection: 'column', alignItems: 'flex-start'}}
                >
                  <div className="product-price mb-3">
                    {product.discountPrice ? (
                      <>
                        <h4 className="price d-inline-block me-2 text-danger">
                          PKR {product.discountPrice}
                        </h4>
                        <span
                          className="old-price text-muted"
                          style={{textDecoration: 'line-through'}}
                        >
                          PKR {product.price}
                        </span>
                      </>
                    ) : (
                      <h4 className="price">PKR {product.price}</h4>
                    )}
                  </div>

                  <div
                    className="product-details-cart-wishlist mt-3 d-flex gap-2"
                    style={{marginLeft: '0px'}}
                  >
                    <button
                      type="button"
                      onClick={handleWishlist}
                      className="btn-wishlist me-2"
                    >
                      <i
                        className={
                          isInWishlist
                            ? 'fa fa-heart text-danger'
                            : 'fa fa-heart-o'
                        }
                      />
                    </button>

                    <button
                      type="button"
                      onClick={handleCart}
                      className={`btn ${
                        isInCart ? 'btn-success text-white' : 'btn-outline-dark'
                      }`}
                    >
                      {isInCart ? 'Remove from cart' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AutoSkeleton>
      </div>
    </main>
  );
};

export default ProductDetail;
