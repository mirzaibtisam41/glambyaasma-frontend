import {X} from 'lucide-react';
import {Link} from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import {useDispatch, useSelector} from 'react-redux';
import {removeFromWishlist} from '../redux/slices/wishlistSlice';
import {addToCart, removeFromCart} from '../redux/slices/cartSlice';
import {toast} from 'sonner';

const Wishlist = () => {
  const dispatch = useDispatch();
  const {items: wishlistItems} = useSelector((state) => state.wishlist);
  const {items: cartItems} = useSelector((state) => state.cart);

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    toast.warning('Item removed from wishlist');
  };

  const handleCartToggle = (product) => {
    const isInCart = cartItems.some((p) => p.id === product.id);
    if (isInCart) {
      dispatch(removeFromCart(product.id));
      toast.warning(`${product.title || 'Item'} removed from cart`);
    } else {
      dispatch(addToCart({...product, quantity: 1}));
      toast.success(`${product.title || 'Item'} added to cart`);
    }
  };

  return (
    <main className="main-content">
      <PageTitle title="Wishlist" />
      <nav aria-label="breadcrumb" className="breadcrumb-style1 text-center">
        <div className="container text-center mb-4">
          <h1 className="title">My Wishlist</h1>
          <p className="desc">
            Here are all the products you love! Add them to your cart anytime.
          </p>
        </div>
      </nav>

      <section className="section-space">
        <div className="container">
          <div className="shopping-wishlist-form table-responsive">
            <table className="table text-center">
              <thead>
                <tr>
                  <th className="product-remove">Remove</th>
                  <th className="product-thumbnail">Image</th>
                  <th className="product-name">Product name</th>
                  <th className="product-price">Unit price</th>
                  <th className="product-stock-status">Stock status</th>
                  <th className="product-add-to-cart">&nbsp;</th>
                </tr>
              </thead>
              <tbody>
                {wishlistItems.length > 0 ? (
                  wishlistItems.map((item) => {
                    const isInCart = cartItems.some((p) => p.id === item.id);
                    return (
                      <tr key={item.id} className="tbody-item">
                        <td className="product-remove">
                          <button
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              backgroundColor: '#ff6565',
                              border: 'none',
                            }}
                            onClick={() => handleRemove(item.id)}
                          >
                            <X size={20} color="#fff" />
                          </button>
                        </td>
                        <td className="product-thumbnail">
                          <div className="thumb">
                            <Link to={`/product/${item.id}`}>
                              <img
                                src={item.image}
                                style={{width: '68px', height: '84px'}}
                                alt={item.title}
                              />
                            </Link>
                          </div>
                        </td>
                        <td className="product-name">
                          <Link className="title" to={`/product/${item.id}`}>
                            {item.title}
                          </Link>
                        </td>
                        <td className="product-price">
                          <span className="price">PKR {item.price}</span>
                        </td>
                        <td className="product-stock-status">
                          <span className="wishlist-in-stock">In Stock</span>
                        </td>
                        <td className="product-add-to-cart">
                          <button
                            className={`btn-shop-cart ${
                              isInCart ? 'btn-success' : ''
                            }`}
                            onClick={() => handleCartToggle(item)}
                          >
                            {isInCart ? 'Remove from Cart' : 'Add to Cart'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      Your wishlist is empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Wishlist;
