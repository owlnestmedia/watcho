import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
  (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
  0
);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Cart is empty</p>
      ) : (
        <div className="grid gap-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow flex gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.name}</h2>
                <p>₹{item.price}</p>
                <p>Qty: {item.quantity}</p>
                <p className="font-semibold">
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 font-semibold"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold">Total: ₹{total}</h2>

            <button
              onClick={clearCart}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
            >
              Place Order
            </button>
          </div>
        </div>
      )}

      <Link
        to="/shop"
        className="mt-4 inline-block bg-blue-600 text-white px-2 py-4 rounded-md hover:bg-blue-700 transition"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default Checkout;
