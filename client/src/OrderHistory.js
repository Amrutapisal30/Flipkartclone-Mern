// src/components/OrderHistory.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email;

  useEffect(() => {
    if (email) {
      axios.get(`http://localhost:5009/orders/${email}`)
        .then(res => setOrders(res.data))
        .catch(err => console.error(err));
    }
  }, [email]);

  return (
    <div className="container mt-4">
      <h2>Your Order History</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div key={order._id} className="card my-3 p-3">
            <h5>Order ID: {order.orderId}</h5>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
            <ul>
              {order.products.map((item, idx) => (
                <li key={idx}>{item.productName} x {item.quantity} = ₹{item.totalPrice}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;
