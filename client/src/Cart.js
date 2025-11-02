import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);

    const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    setGrandTotal(total);
  }, []);

  const removeItem = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const total = updatedCart.reduce((sum, item) => sum + item.totalPrice, 0);
    setGrandTotal(total);
  };

  const handleCheckout = () => {
    navigate("/order");
  };

  return (
    <div className="container my-4">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list-group mb-4">
            {cartItems.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <h6>{item.Productname}</h6>
                  <p className="mb-1">Quantity: {item.quantity}</p>
                  <p className="mb-0 text-success">Unit Price: ₹{item.Price}</p>
                </div>
                <div className="text-end">
                  <p className="mb-1 fw-bold">₹{item.totalPrice}</p>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(index)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <h4 className="text-end">Grand Total: ₹{grandTotal}</h4>
          <div className="text-end">
            <button className="btn btn-primary" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
