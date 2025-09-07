import React from 'react';
import PageTitle from '../components/PageTitle';
import {useSelector, useDispatch} from 'react-redux';
import {removeFromCart, addToCart} from '../redux/slices/cartSlice';
import {toast} from 'sonner';
import {X} from 'lucide-react';
import {Link} from 'react-router-dom';

const RoundButton = ({label, onClick}) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-circle border-0"
    style={{
      width: '32px',
      height: '32px',
      fontSize: '20px',
      fontWeight: 'bold',
      color: 'white',
      backgroundColor: '#ff6565',
      cursor: 'pointer',
    }}
  >
    {label}
  </button>
);

const QuantityDisplay = ({qty}) => (
  <span
    className="mx-2 fw-bold"
    style={{fontSize: '16px', minWidth: '30px', textAlign: 'center'}}
  >
    {qty}
  </span>
);

const ProductQuantity = ({quantity, onChange}) => {
  const increaseQty = () => onChange(quantity + 1);
  const decreaseQty = () => onChange(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="d-inline-flex align-items-center border rounded-pill px-2 py-1 shadow-sm bg-white">
      <RoundButton label="−" onClick={decreaseQty} />
      <QuantityDisplay qty={quantity} />
      <RoundButton label="+" onClick={increaseQty} />
    </div>
  );
};

const Cart = () => {
  const dispatch = useDispatch();
  const {items: cartItems} = useSelector((state) => state.cart);

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
    toast.warning(`${item.title} removed from cart`);
  };

  const handleQuantityChange = (item, newQty) => {
    dispatch(addToCart({...item, quantity: newQty}));
    toast.success(`${item.title} quantity updated`);
  };

  const getItemEffectivePrice = (item) =>
    item.discountPrice ? item.price - item.discountPrice : item.price;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalDiscount = cartItems.reduce(
    (sum, item) =>
      sum + (item.discountPrice ? item.discountPrice * item.quantity : 0),
    0
  );

  const total = subtotal - totalDiscount;

  return (
    <main className="main-content">
      <PageTitle title="Cart" />
      <nav aria-label="breadcrumb" className="breadcrumb-style1">
        <div className="container text-center mb-4">
          <h1 className="title">Your Shopping Cart</h1>
          <p className="desc">
            Review the items in your cart, update quantities, and proceed to
            checkout when ready.
          </p>
        </div>
      </nav>

      <section className="section-space">
        <div className="container">
          <div className="shopping-cart-form table-responsive">
            <table className="table text-center">
              <thead>
                <tr>
                  <th className="product-remove">Remove</th>
                  <th className="product-thumbnail">Image</th>
                  <th className="product-name">Product</th>
                  <th className="product-price">Price</th>
                  <th className="product-quantity">Quantity</th>
                  <th className="product-subtotal">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.length > 0 ? (
                  cartItems.map((item) => {
                    const effectivePrice = getItemEffectivePrice(item);
                    return (
                      <tr key={item.id} className="tbody-item">
                        <td className="product-remove">
                          {' '}
                          <button
                            onClick={() => handleRemove(item)}
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              border: 'none',
                              backgroundColor: '#ff4d4f',
                              cursor: 'pointer',
                            }}
                          >
                            {' '}
                            <X size={18} color="#fff" />{' '}
                          </button>{' '}
                        </td>
                        <td className="product-thumbnail">
                          <div className="thumb">
                            <a href={item.link}>
                              <img
                                src={item.image}
                                style={{width: '68px', height: '84px'}}
                                alt={item.title}
                              />
                            </a>
                          </div>
                        </td>
                        <td className="product-name">
                          <a className="title" href={item.link}>
                            {item.title}
                          </a>
                        </td>
                        <td className="product-price">
                          {item.discountPrice ? (
                            <>
                              <span className="price text-danger">
                                PKR {effectivePrice}
                              </span>{' '}
                              <span
                                style={{
                                  textDecoration: 'line-through',
                                  color: '#999',
                                }}
                              >
                                PKR {item.price}
                              </span>
                            </>
                          ) : (
                            <span className="price">PKR {item.price}</span>
                          )}
                        </td>
                        <td className="product-quantity">
                          <ProductQuantity
                            quantity={item.quantity}
                            onChange={(qty) => handleQuantityChange(item, qty)}
                          />
                        </td>
                        <td className="product-subtotal">
                          <span className="price">
                            PKR {(effectivePrice * item.quantity).toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      Your cart is empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-5">
            <div className="col-12 col-lg-6 ms-auto">
              <div className="cart-totals-wrap">
                <h2 className="title">Cart totals</h2>
                <table>
                  <tbody>
                    <tr className="cart-subtotal">
                      <th>Subtotal</th>
                      <td>
                        <span className="amount">
                          PKR {subtotal.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                    <tr className="order-total">
                      <th>Discount</th>
                      <td>
                        <span className="amount">
                          PKR {totalDiscount.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                    <tr className="order-total">
                      <th style={{color: '#ff6565', fontSize: '20px'}}>
                        Total
                      </th>
                      <td>
                        <span style={{color: '#ff6565'}} className="amount">
                          PKR {total.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-3">
                  <Link
                    to="/checkout"
                    className="checkout-button w-100 text-center"
                  >
                    Proceed to checkout
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Cart;
