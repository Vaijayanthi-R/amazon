// import { createContext, useState } from "react";

// // Create context
// export const CartContext = createContext();

// // Provider
// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   // Add to cart logic (Amazon style)
//   const addToCart = (product) => {
//     setCart(prevCart => {
//       const existingItem = prevCart.find(item => item.id === product.id);

//       if (existingItem) {
//         return prevCart.map(item =>
//           item.id === product.id
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         );
//       }

//       return [...prevCart, { ...product, qty: 1 }];
//     });
//   };

//   // Cart count for navbar
//   const cartCount = cart.reduce((total, item) => total + item.qty, 0);

//   return (
//     <CartContext.Provider value={{ cart, addToCart, cartCount }}>
//       {children}
//     </CartContext.Provider>
//   );
// };




// import { createContext, useState } from "react";

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);

//       if (existing) {
//         if (existing.quantity >= 10) return prev;

//         return prev.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   const increaseQty = (id) => {
//     setCart(cart =>
//       cart.map(item =>
//         item.id === id && item.quantity < 10
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   };

//   const decreaseQty = (id) => {
//     setCart(cart =>
//       cart
//         .map(item =>
//           item.id === id
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter(item => item.quantity > 0)
//     );
//   };

//   const totalAmount = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{ cart, addToCart, increaseQty, decreaseQty, totalAmount }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };



import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.quantity < 10) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return prev;
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, qty) => {
    if (qty < 1) removeFromCart(id);
    else if (qty <= 10)
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
      );
  };

  const getTotal = () => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, getTotal }}>
      {children}
    </CartContext.Provider>
  );
};


