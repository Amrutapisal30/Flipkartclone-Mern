// import React from "react";
// import { BrowserRouter as Router, Route,Routes,Link} from "react-router-dom";


// import Navbar from "./Navbar1";
// import Productapi from "./Productapi";
// import AddProduct from "./AddProduct";
// const App = () => {
//   return (
//     <Router>
//       <div className="app">
//         <div className="content">
//           <Navbar />
//           <Routes>
    
//             <Route path="/" element={<AddProduct></AddProduct>} />
//             <Route path="/products" element={<Productapi></Productapi>} />
            
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// };

// // export default App;
// import Navbar from './Navbar'
// import Login from './Login'
// import Signup from './Signup'

// const App = () => {
//   return (
//     <Router>
//       <nav>
//         <Link to="/signup">Signup</Link> | <Link to="/login">Login</Link>
//       </nav>
//       <Routes>
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/home" element={<Navbar />} />
//       </Routes>
//     </Router>
//   );
// };
// export default App;
// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup'
import Navbar from "./Navbar";
import Navbar1 from "./Navbar1";
import ProductDetails from './ProductDetails';
import Cart from './Cart';
import OrderPage from './OrderPage';
import AddProduct from './AddProduct';
import Productapi from './Productapi';
import AdminOrders from './AdminOrders';


function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/admin-dashboard" element={<Navbar1 />} /> */}
        {/* <Route path="/admin-dashboard/*" element={<Navbar1 />} /> */}
<Route path="/admin-dashboard" element={<Navbar1 />}>
  <Route path="add" element={<AddProduct />} />
  <Route path="products" element={<Productapi />} />
  <Route path="orders" element={<AdminOrders />} />
</Route>

        <Route path="/user-dashboard" element={<Navbar />} />
        <Route path="/user-dashboard/product/:id" element={<ProductDetails />} />
         <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<OrderPage />} />
     
      </Routes>
    </Router>
  );
}

export default App;
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Productapi from './Productapi';
// import AddProduct from './AddProduct';
// import Login from './Login';
// import Signup from './Signup';
// import Navbar1 from './Navbar1';
// import Navbar from './Navbar'; // user

// function App() {
//   const role = localStorage.getItem('role');

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Admin Routes */}
//         {role === 'admin' && (
//           <>
//             <Route path="/admin-dashboard" element={<Navbar1 />} />
//             <Route path="/admin-dashboard/add" element={<AddProduct />} />
//             <Route path="/admin-dashboard/products" element={<Productapi />} />
//           </>
//         )}

//         {/* User Routes */}
//         {role === 'user' && (
//           <Route path="/user-dashboard" element={<Navbar />} />
//         )}

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }
// export default App;