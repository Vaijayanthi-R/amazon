// import { useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import ProductCard from "../components/ProductCard";
// import products from "../data/Products";

// const Products = () => {
//   const { addToCart } = useContext(CartContext);
//   const [filter, setFilter] = useState("");

//   const filteredProducts = products.filter((p) =>
//     p.title.toLowerCase().includes(filter.toLowerCase())
//   );

//   return (
//     <div style={{ padding: 20 }}>
//       <input
//         type="text"
//         placeholder="Search product"
//         value={filter}
//         onChange={(e) => setFilter(e.target.value)}
//         style={{ marginBottom: 20, padding: 5 }}
//       />
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
//         {filteredProducts.map((product) => (
//           <ProductCard key={product.id} product={product} addToCart={addToCart} />
//         ))}
//       </div>
//     </div>
//   );
// };
// export default Products;

import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/Products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const { addToCart } = useContext(CartContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: 20 }}>
      <input
        type="text"
        placeholder="Search product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: 5, width: "48%", marginRight: "2%" }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ marginBottom: 20, padding: 5, width: "48%" }}
      >
        {categories.map((cat, idx) => (
          <option key={idx} value={cat}>{cat}</option>
        ))}
      </select>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Products;




