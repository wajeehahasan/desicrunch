const CartModal = ({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onClearCart, onCheckout, total }) => {
  if (!isOpen) return null

  return (
    <div className="modal show" onClick={(e) => e.target.classList.contains('modal') && onClose()}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Shopping Cart</h2>
          <span className="close-modal" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body">
          <div id="cart-items">
            {cart.length === 0 ? (
              <div className="empty-cart">Your cart is empty</div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                  </div>
                  <div className="cart-item-quantity">
                    <button className="quantity-btn" onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="quantity-btn" onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
                  </div>
                  <button className="remove-item" onClick={() => onRemoveItem(item.id)}>Remove</button>
                </div>
              ))
            )}
          </div>
          <div className="cart-total">
            <strong>Total: $<span id="cart-total">{total.toFixed(2)}</span></strong>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClearCart}>Clear Cart</button>
          <button className="btn-primary" onClick={onCheckout}>Checkout</button>
        </div>
      </div>
    </div>
  )
}

export default CartModal

