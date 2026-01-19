// import React from "react";

// function Nav() {
//   return (
//     <nav className="navbar navbar-expand-lg bg-body-tertiary">
//       <div className="container-fluid">
//         <a className="navbar-brand" href="#">
//           MyWebsite
//         </a>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <a className="nav-link active" aria-current="page" href="#">
//                 Home
//               </a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#">
//                 Link
//               </a>
//             </li>

//             <li className="nav-item dropdown">
//               <a
//                 className="nav-link dropdown-toggle"
//                 href="#"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 Dropdown
//               </a>
//               <ul className="dropdown-menu">
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Action
//                   </a>
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Another action
//                   </a>
//                 </li>
//                 <li>
//                   <hr className="dropdown-divider" />
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Something else here
//                   </a>
//                 </li>
//               </ul>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link disabled" aria-disabled="true">
//                 Disabled
//               </a>
//             </li>
//           </ul>

//           <form className="d-flex" role="search">
//             <input
//               className="form-control me-2"
//               type="search"
//               placeholder="Search"
//               aria-label="Search"
//             />
//             <button className="btn btn-outline-success" type="submit">
//               Search
//             </button>
//           </form>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Nav;



// import React from "react";

// export default function Nav() {
//   return (
//     <nav className="navbar navbar-dark bg-dark">
//       <span className="navbar-brand ms-3">Amazon Clone</span>
//     </nav>
//   );
// }



// export default function Nav() {
//   return (
//     <nav className="navbar navbar-dark bg-dark px-3">
//       <span className="navbar-brand">Amazon Clone</span>
//       <button className="btn btn-warning">Cart</button>
//     </nav>
//   );
// }

// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// const Nav = ({ search, setSearch }) => {
//   const { cartCount } = useContext(CartContext);

//   return (
//     <nav className="navbar navbar-dark bg-dark px-3">
//       <span className="navbar-brand">Amazon Clone</span>

//       <input
//         className="form-control w-50"
//         placeholder="Search products"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <span className="text-white ms-3">
//         🛒 Cart ({cartCount})
//       </span>
//     </nav>
//   );
// };

// export default Nav;

// import { Link } from "react-router-dom";
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// const Nav = () => {
//   const { cartItems } = useContext(CartContext);
//   const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

//   return (
//     <nav style={{ padding: "10px", background: "#232f3e", color: "white" }}>
//       <Link to="/" style={{ marginRight: 20, color: "white" }}>Home</Link>
//       <Link to="/products" style={{ marginRight: 20, color: "white" }}>Products</Link>
//       <Link to="/cart" style={{ position: "relative", color: "white" }}>
//         Cart
//         {totalItems > 0 && (
//           <span style={{
//             position: "absolute",
//             top: -5,
//             right: -10,
//             background: "red",
//             borderRadius: "50%",
//             padding: "2px 6px",
//             fontSize: "12px",
//           }}>
//             {totalItems}
//           </span>
//         )}
//       </Link>
//     </nav>
//   );
// };

// export default Nav;

import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa"; // cart icon from react-icons

const Nav = () => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      background: "#232f3e",
      color: "white"
    }}>
      <div>
        <Link to="/" style={{ marginRight: 20, color: "white" }}>Home</Link>
        <Link to="/products" style={{ marginRight: 20, color: "white" }}>Products</Link>
      </div>

      {/* Cart Icon */}
      <div style={{ position: "relative" }}>
        <Link to="/cart" style={{ color: "white", fontSize: "20px" }}>
          <FaShoppingCart />
          {totalItems > 0 && (
            <span style={{
              position: "absolute",
              top: -5,
              right: -10,
              background: "red",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
              fontWeight: "bold",
            }}>
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Nav;



