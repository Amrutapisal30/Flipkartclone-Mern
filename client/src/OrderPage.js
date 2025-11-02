import React from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
// import { useNavigate } from "react-router-dom";
// const OrderPage = () => {
//   const handlePlaceOrder = async () => {
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
//     const user = JSON.parse(localStorage.getItem("user"));
//     const customerName = user?.name || "Anonymous";
//     const orderId = uuidv4(); // ✅ Added back

//     const orderData = {
//       orderId,
//       customerName,
//       totalAmount,
//       products: cart.map((item) => ({
//         productName: item.Productname,
//         quantity: item.quantity,
//         totalPrice: item.totalPrice,
//       })),
//     };

//     try {
//       const res = await axios.post("http://localhost:5009/create", orderData);
//       alert("Order placed successfully!");
//       localStorage.removeItem("cart");
//     } catch (err) {
//       console.error("Error placing order", err);
//       alert("Failed to place order");
//     }
//   };

//   return (
//     <div className="container my-4">
//       <h2>Checkout</h2>
//       <button className="btn btn-success" onClick={handlePlaceOrder}>
//         Place Order
//       </button>
//     </div>
//   );
// };

const OrderPage = () => {
  // const navigate = useNavigate()
  const handlePlaceOrder = async () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const user = JSON.parse(localStorage.getItem("user"));
    const customerName = user?.name || "Anonymous";
    const customerEmail = user?.email || "noemail@example.com"; // ✅ Add this
    const orderId = uuidv4();

    const orderData = {
      orderId,
      customerName,
      customerEmail, // ✅ Include this in request
      totalAmount,
      products: cart.map((item) => ({
        productName: item.Productname,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
      })),
    };

    try {
      const res = await axios.post("http://localhost:5009/create", orderData);
      // navigate("/order-success");
      alert("Order placed successfully!");
      localStorage.removeItem("cart");
    } catch (err) {
      console.error("Error placing order", err.response?.data || err);
      alert("Failed to place order");
    }
  };

  return (
    <div className="container my-4">
      <h2>Checkout</h2>
      <button className="btn btn-success" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
};


export default OrderPage;
