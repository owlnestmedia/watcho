import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map((item, index) => (
        <div key={index} className="flex gap-6 border p-4 mb-4 rounded">
          <img src={item.image} className="w-24 rounded" />
          <div>
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-indigo-600 font-bold">₹{item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
