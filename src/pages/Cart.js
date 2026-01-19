import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, updateQuantity, getTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) return <h2 style={{ padding: 20 }}>Cart is Empty</h2>;

  return (
    <div style={{ padding: 20 }}>
      {cartItems.map(item => (
        <div key={item.id} style={{ display: "flex", marginBottom: 10, alignItems: "center" }}>
          <img src={item.thumbnail} alt={item.title} width={100} height={100} />
          <h4 style={{ marginLeft: 10, flex: 1 }}>{item.title}</h4>
          <div>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <span style={{ margin: "0 10px" }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>
          <p style={{ marginLeft: 20 }}>${item.price * item.quantity}</p>
        </div>
      ))}
      <h3>Grand Total: ${getTotal()}</h3>
      <button
        onClick={() => navigate("/checkout")}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "#f0c14b",
          border: "1px solid #a88734",
          cursor: "pointer"
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
