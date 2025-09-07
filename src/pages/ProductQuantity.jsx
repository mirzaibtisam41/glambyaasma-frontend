const RoundButton = ({label, onClick, disabled}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="rounded-circle border-0"
    style={{
      width: '42px',
      height: '42px',
      fontSize: '22px',
      fontWeight: 'bold',
      color: 'white',
      backgroundColor: disabled ? '#ccc' : '#ff6565',
      cursor: disabled ? 'not-allowed' : 'pointer',
    }}
  >
    {label}
  </button>
);

const QuantityDisplay = ({qty}) => (
  <span
    className="mx-3 fw-bold"
    style={{fontSize: '20px', minWidth: '40px', textAlign: 'center'}}
  >
    {qty}
  </span>
);

const ProductQuantity = ({quantity = 1, setQuantity, disabled = false}) => {
  const increaseQty = () => !disabled && setQuantity(quantity + 1);
  const decreaseQty = () =>
    !disabled && setQuantity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="product-details-pro-qty mb-4">
      <div className="d-inline-flex align-items-center border rounded-pill px-2 py-1 shadow-sm bg-white">
        <RoundButton
          label="−"
          onClick={decreaseQty}
          disabled={disabled || quantity <= 1}
        />
        <QuantityDisplay qty={quantity} />
        <RoundButton label="+" onClick={increaseQty} disabled={disabled} />
      </div>
    </div>
  );
};

export default ProductQuantity;
