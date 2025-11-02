// src/components/AdminOrders.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5009/admin/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2>All Orders (Admin Panel)</h2>
      {orders.map(order => (
        <div key={order._id} className="card my-3 p-3">
          <h5>Order ID: {order.orderId}</h5>
          <p>Customer: {order.customerName} ({order.customerEmail})</p>
          <p>Total: ₹{order.totalAmount}</p>
          <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
          <ul>
            {order.products.map((item, idx) => (
              <li key={idx}>{item.productName} x {item.quantity} = ₹{item.totalPrice}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;
