// import React from "react";

// function Services() {
//   return (
//     <div className="container px-4 py-5" id="services">
//       <h2 className="pb-2 border-bottom text-center mb-4">Our Services</h2>

//       <div className="row g-4 row-cols-1 row-cols-md-3">
//         {/* Service 1 */}
//         <div className="col">
//           <div className="card h-100 text-center">
//             <div className="card-body">
//               <h5 className="card-title">Web Development</h5>
//               <p className="card-text">
//                 Building responsive and modern websites using React and Bootstrap.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Service 2 */}
//         <div className="col">
//           <div className="card h-100 text-center">
//             <div className="card-body">
//               <h5 className="card-title">UI/UX Design</h5>
//               <p className="card-text">
//                 Creating intuitive and user-friendly interfaces for web applications.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Service 3 */}
//         <div className="col">
//           <div className="card h-100 text-center">
//             <div className="card-body">
//               <h5 className="card-title">SEO Optimization</h5>
//               <p className="card-text">
//                 Improving website visibility and search engine ranking effectively.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Services;



// import React from "react";

// export default function Service() {
//   return (
//     <div className="container mt-5">
//       <h2>Our Services</h2>
//       <ul>
//         <li>Fast Delivery</li>
//         <li>Secure Payments</li>
//         <li>24/7 Customer Support</li>
//         <li>Easy Returns</li>
//       </ul>
//     </div>
//   );
// }


import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Service() {
  const { cart, increaseQty, decreaseQty, totalAmount } = useContext(CartContext);

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
          <img src={item.image} width="80" alt="" />
          <div style={{ marginLeft: 10 }}>
            <h4>{item.title}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span style={{ margin: "0 10px" }}>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>
    </div>
  );
}
