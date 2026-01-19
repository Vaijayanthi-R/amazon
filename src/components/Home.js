// import React from "react";

// function Home() {
//   return (
//     <div className="px-4 py-5 my-5 text-center">
//       <h1 className="display-5 fw-bold text-body-emphasis">
//         Welcome to My Website
//       </h1>

//       <div className="col-lg-6 mx-auto">
//         <p className="lead mb-4">
//           Quickly design and customize responsive mobile-first sites using
//           Bootstrap and React.
//         </p>

//         <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
//           <button
//             type="button"
//             className="btn btn-primary btn-lg px-4 gap-3"
//           >
//             Get Started
//           </button>

//           <button
//             type="button"
//             className="btn btn-outline-secondary btn-lg px-4"
//           >
//             Learn More
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Home;



// import React, { Suspense, lazy } from "react";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// // Lazy loaded components
// const Nav = lazy(() => import("./components/Nav"));
// const Home = lazy(() => import("./components/Home"));
// const About = lazy(() => import("./components/About"));
// const Service = lazy(() => import("./components/Service"));
// const Footer = lazy(() => import("./components/Footer"));

// function App() {
//   return (
//     <Suspense 
//       fallback={
//         <div className="text-center mt-5">
//           <div className="spinner-border text-primary"></div>
//           <p>Loading...</p>
//         </div>
//       }
//     >
//       <Nav />
//       <Home />
//       <About />
//       <Service />
//       <Footer />
//     </Suspense>
//   );
// }

// export default App;



// 


// import products from "../data/products";
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// export default function Home() {
//   const { addToCart } = useContext(CartContext);

//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, padding: 20 }}>
//       {products.map(product => (
//         <div key={product.id} style={{ border: "1px solid #ccc", padding: 10 }}>
//           <img src={product.image} alt="" width="100%" height="150" />
//           <h4>{product.title}</h4>
//           <p>₹{product.price}</p>
//           <button onClick={() => addToCart(product)}>
//             Add to Cart
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }
