// const ProductCard = ({ product, addToCart }) => {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: 10, textAlign: "center" }}>
//       <img
//         src={product.thumbnail}  // from JSON
//         alt={product.title}
//         style={{ width: "100%", height: 150, objectFit: "cover" }}
//       />
//       <h4>{product.title}</h4>
//       <p>${product.price}</p>
//       <button
//         onClick={() => addToCart(product)}
//         style={{ padding: "5px 10px", cursor: "pointer" }}
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// };

// export default ProductCard;




const ProductCard = ({ product, addToCart }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, textAlign: "center" }}>
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"   // ✅ LAZY IMAGE LOADING
        style={{ width: "100%", height: 150, objectFit: "cover" }}
      />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

