import React from "react";
import { FaSearch, FaUser, FaShoppingCart, FaStore, FaChevronDown} from "react-icons/fa";
import './Navbar.css'
// import { Outlet } from 'react-router-dom';
import ProductSlider from './ProductSlider'; // adjust the path if needed
import Footer from './Footer';

const categories = [
  { name: "Top Offers", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/75ac28a1e9192898.png?q=100" },
  { name: "Mobiles & Tablets", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/cd6aca4f61e8ea95.png?q=100" },
  { name: "TVs & Appliances", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/9c64dfa667885ca9.png?q=100" },
  { name: "Electronics", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/4d6b13d5a0e0724a.png?q=100" },
  { name: "Fashion", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/ec2982e5564fe07c.png?q=100" },
  { name: "Beauty, Food..", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/8aa98ff80927c17b.png?q=100" },
  { name: "Home & Kitchen", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/febcb9896245caf4.png?q=100" },
  { name: "Furniture", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/cddd92e134ba3ea9.png?q=100" },
  { name: "Flight Bookings", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/d9eea6cd0e7b68bb.png?q=100" },
  { name: "Grocery", img: "https://rukminim2.flixcart.com/fk-p-flap/68/68/image/2ebb95ec20eae8f1.png?q=100" },
];



const Navbar = () => {
  return (
    <div>
      <div className="navbar">
        <div className="logo">
          <span className="logo-text"><i>Flipkart</i></span>
          <span className="plus">Explore <span className="plus-yellow">Plus âœ¨</span></span>
        </div>

        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search for Products, Brands and More" />
        </div>

        <div className="nav-actions">
          <div className="action">
            <FaUser />
            <span>Login <FaChevronDown size={10} /></span>
          </div>
          <div className="action">
            <FaShoppingCart />
            <span>Cart</span>
          </div>
          <div className="action">
            <FaStore />
            <span>Become a Seller</span>
          </div>
          
        </div>
      </div>
      

      <div className="categories">
        {categories.map((item, index) => (
          <div key={index} className="category-item">
            <img src={item.img} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/d10646f317bc57f5.jpg?q=20" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/224516155a859134.jpeg?q=20" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/efb53c89f5d15664.jpeg?q=20" className="d-block w-100" alt="..." />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

<ProductSlider></ProductSlider>
<Footer></Footer>
</div>

  );
};

export default Navbar;
