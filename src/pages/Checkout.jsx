import React, {useState} from 'react';
import PageTitle from '../components/PageTitle';
import {useDispatch, useSelector} from 'react-redux';
import {toast} from 'sonner';
import {clearCart} from '../redux/slices/cartSlice';

const Checkout = () => {
  const dispatch = useDispatch();
  const {items: cartItems} = useSelector((state) => state.cart);

  const [form, setForm] = useState({
    f_name: '',
    l_name: '',
    email: '',
    street: '',
    city: '',
    country: 'Pakistan',
  });

  const handleChange = (e) => {
    const {id, value} = e.target;
    setForm({...form, [id]: value});
  };

  const getEffectivePrice = (item) =>
    item.discountPrice ? item.price - item.discountPrice : item.price;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + getEffectivePrice(item) * item.quantity,
    0
  );

  const totalDiscount = cartItems.reduce(
    (sum, item) =>
      sum + (item.discountPrice ? item.discountPrice * item.quantity : 0),
    0
  );

  const total = subtotal;

  const handlePlaceOrder = () => {
    const isOrderPlace = confirm(
      'Are you sure you want to place the order? If yes, your cart will be cleared.'
    );

    if (!isOrderPlace) {
      return;
    }

    const requiredFields = [
      {key: 'f_name', label: 'First Name'},
      {key: 'l_name', label: 'Last Name'},
      {key: 'email', label: 'Email'},
      {key: 'street', label: 'Street Address'},
      {key: 'city', label: 'City'},
    ];

    for (let field of requiredFields) {
      if (!form[field.key].trim()) {
        toast.error(`Please fill in ${field.label}`);
        return;
      }
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    let message = `*New Order*\n\n*Customer Details:*\n`;
    message += `Name: ${form.f_name} ${form.l_name}\n`;
    message += `Email: ${form.email}\n`;
    message += `Street: ${form.street}\n`;
    message += `City: ${form.city}\n`;
    message += `Country: ${form.country}\n\n*Order Details:*\n`;

    cartItems.forEach((item, index) => {
      const price = getEffectivePrice(item);
      message += `${index + 1}. ${item.title} × ${item.quantity} = PKR ${(
        price * item.quantity
      ).toFixed(2)}\n`;
    });

    message += `\nSubtotal: PKR ${subtotal.toFixed(2)}\n`;
    message += `Discount: PKR ${totalDiscount.toFixed(2)}\n`;
    message += `Total: PKR ${total.toFixed(2)}\n`;

    try {
      navigator.clipboard.writeText(message).then(() => {
        const toastId = toast.loading(
          'Order copied as a message! Paste it in WhatsApp chat. Redirecting to WhatsApp...'
        );

        const whatsappNumber = '923202293320';

        setTimeout(() => {
          dispatch(clearCart());
          setForm({
            f_name: '',
            l_name: '',
            email: '',
            street: '',
            city: '',
            country: 'Pakistan',
          });
          window.open(`https://wa.me/${whatsappNumber}`, '_blank');
          toast.dismiss(toastId);
        }, 5000);
      });
    } catch {
      toast.error('Failed to copy order. Please try again.');
    }
  };

  return (
    <main className="main-content">
      <PageTitle title="Checkout" />
      <nav aria-label="breadcrumb" className="breadcrumb-style1">
        <div className="container text-center mb-4">
          <h1 className="title">Checkout</h1>
          <p className="desc">
            Complete your order by filling in your billing details and choosing
            a payment method.
          </p>
        </div>
      </nav>

      <section className="shopping-checkout-wrap section-space">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="checkout-billing-details-wrap">
                <h2 className="title">Billing details</h2>
                <div className="billing-form-wrap">
                  <form>
                    <div className="row">
                      {['f_name', 'l_name', 'email', 'street', 'city'].map(
                        (field) => (
                          <div
                            key={field}
                            className={`col-md-${
                              field === 'email' ? '12' : '6'
                            }`}
                          >
                            <div className="form-group">
                              <label htmlFor={field}>
                                {field
                                  .replace('_', ' ')
                                  .replace(/\b\w/g, (l) =>
                                    l.toUpperCase()
                                  )}{' '}
                                <abbr className="required">*</abbr>
                              </label>
                              <input
                                id={field}
                                type={field === 'email' ? 'email' : 'text'}
                                className="form-control"
                                value={form[field]}
                                onChange={handleChange}
                                placeholder={
                                  field === 'street'
                                    ? 'House number and street name'
                                    : ''
                                }
                              />
                            </div>
                          </div>
                        )
                      )}
                      <div className="col-md-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="country">
                            Country <abbr className="required">*</abbr>
                          </label>
                          <select
                            id="country"
                            className="form-control wide"
                            value="Pakistan"
                            disabled
                          >
                            <option>Pakistan</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="checkout-order-details-wrap">
                <div className="order-details-table-wrap table-responsive">
                  <h2 className="title mb-25">Your order</h2>
                  <table className="table">
                    <thead>
                      <tr>
                        <th className="product-name">Product(s)</th>
                        <th className="product-total">Total</th>
                      </tr>
                    </thead>
                    <tbody className="table-body">
                      {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                          <tr key={item.id} className="cart-item">
                            <td className="product-name">
                              {item.title}{' '}
                              <span className="product-quantity">
                                × {item.quantity}
                              </span>
                            </td>
                            <td className="product-total">
                              PKR{' '}
                              {(
                                getEffectivePrice(item) * item.quantity
                              ).toFixed(2)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="2" className="text-center">
                            Your cart is empty.
                          </td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className="table-foot">
                      <tr className="cart-subtotal">
                        <th>Subtotal</th>
                        <td>PKR {subtotal.toFixed(2)}</td>
                      </tr>
                      <tr className="order-total">
                        <th>Discount</th>
                        <td>PKR {totalDiscount.toFixed(2)}</td>
                      </tr>
                      <tr className="order-total">
                        <th>Total</th>
                        <td>PKR {total.toFixed(2)}</td>
                      </tr>
                    </tfoot>
                  </table>

                  <div className="shop-payment-method mt-4">
                    <button
                      onClick={handlePlaceOrder}
                      className="btn-place-order w-100 text-center"
                    >
                      Place order via WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Checkout;
