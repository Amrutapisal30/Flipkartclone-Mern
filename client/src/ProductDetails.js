// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:5008/product/${id}`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error("Error fetching product details", err));
//   }, [id]);

//   if (!product) return <div>Loading...</div>;

//   return (
//     <div className="container my-4">
//       <h2>{product.Productname}</h2>
//       <img src={product.ImageUrl} alt={product.Productname} style={{ maxWidth: "300px" }} />
//       <p>{product.Description}</p>
//       <p className="text-success fw-bold">₹{product.Price}</p>
//     </div>
//   );
// };

// export default ProductDetails;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const ProductDetail = () => {
    const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios
      .get(`http://localhost:5008/product/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product details", err));
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    setQuantity(value >= 1 ? value : 1);
  };

  // const addToCart = () => {
  //   let cart = JSON.parse(localStorage.getItem("cart")) || [];

  //   const cartItem = {
  //     ...product,
  //     quantity,
  //     totalPrice: product.Price * quantity,
  //   };

  //   cart.push(cartItem);
  //   localStorage.setItem("cart", JSON.stringify(cart));
  //   alert("Product added to cart!");
  // };
  const addToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartItem = {
    ...product,
    quantity,
    totalPrice: product.Price * quantity,
  };

  cart.push(cartItem);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart!");
  navigate("/cart");
};


  if (!product) return <div>Loading...</div>;

  return (
    <div className="container my-4">
      <h2>{product.Productname}</h2>
      <img
        src={product.ImageUrl}
        alt={product.Productname}
        style={{ maxWidth: "300px" }}
      />
      <p>{product.Description}</p>
      <p className="text-success fw-bold">₹{product.Price}</p>

      <div className="mb-3">
        <label htmlFor="quantity" className="form-label">Quantity:</label>
        <input
          type="number"
          id="quantity"
          className="form-control"
          style={{ width: "100px" }}
          value={quantity}
          onChange={handleQuantityChange}
          min="1"
        />
      </div>

      <p className="fw-bold">Total: ₹{product.Price * quantity}</p>

      {/* <button className="btn btn-primary" onClick={addToCart}>
        Add to Cart
      </button> */}
      {/* <button className="btn btn-success ms-2" onClick={() => navigate("/cart")}>
  Go to Cart
</button> */}

<button className="btn btn-success" onClick={addToCart}>
  Add to Cart and Go
</button>
    </div>
  );
};

export default ProductDetail;
