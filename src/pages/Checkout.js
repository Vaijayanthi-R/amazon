import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cartItems, getTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
    navigate("/"); // redirect to home
  };

  if (cartItems.length === 0) return <h2 style={{ padding: 20 }}>Cart is Empty</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      {cartItems.map(item => (
        <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
          <img src={item.thumbnail} alt={item.title} width={100} height={100} />
          <h4 style={{ marginLeft: 10, flex: 1 }}>{item.title}</h4>
          <p>${item.price} x {item.quantity} = ${item.price * item.quantity}</p>
        </div>
      ))}
      <h3>Grand Total: ${getTotal()}</h3>
      <button
        onClick={handlePlaceOrder}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "#f0c14b",
          border: "1px solid #a88734",
          cursor: "pointer"
        }}
      >
        Place Order
      </button>
    </div>
  );
};

export default Checkout;

