import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [qty, setQty] = useState(1);

  const product = {
    id,
    name: "Fossil Chronograph",
    price: 999450,
    image:
      "https://www.gearhouseclearance.com/ebay/images/2025/fossil_mens_flynn_2_gd_sm.jpg",
    description:
      "Premium chronograph watch with stainless steel design, perfect for daily wear and special occasions.",
    category: "Luxury",
    stock: "In Stock",
    rating: 4.5,
    reviews: 128,
  };

  const relatedProducts = [
    {
      id: 2,
      name: "Titan Edge",
      price: 9999,
      image:
        "data:image/jpeg;base64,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",
    },
    {
      id: 3,
      name: "Casio G-Shock",
      price: 14999,
      image:
        "https://www.watchkings.com.au/cdn/shop/collections/download.png?v=1718073884&width=1280",
    },
  ];

 

  const navigate = useNavigate();

const handleAddToCart = () => {
  addToCart({ ...product, qty });
  navigate("/checkout"); // redirect after adding
};


  return (
    <div className="bg-gray-100 min-h-screen">

      {/* NAVBAR */}
      <div className="w-full bg-blue-600 text-white fixed top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-between">
    <Link to="/" className="text-3xl font-bold tracking-wide">
      WATCHO
    </Link>


    <div className="flex flex-wrap gap-6 text-lg mt-4 sm:mt-0">
      <Link to="/" className="hover:text-gray-200">Home</Link>
      <Link to="/Shop" className="hover:text-gray-200">Shop</Link>
      <Link to="/Product" className="hover:text-gray-200">Products</Link>
      <Link to="/Checkout" className="hover:text-gray-200">Checkout</Link>
    </div>
        </div>
      </div>

      {/* PRODUCT */}
      <div className="max-w-4xl mx-auto px-6 pt-28 pb-16 grid md:grid-cols-2 gap-12">

        {/* IMAGE */}
        <img src={product.image} alt={product.name}
          className="rounded-xl shadow-lg w-full" />

        {/* DETAILS */}
        <div>
          <h1 className="text-4xl font-bold">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2 text-yellow-500">
            ⭐⭐⭐⭐☆
            <span className="text-gray-500 text-sm">
              ({product.reviews} reviews)
            </span>
          </div>

          <p className="text-indigo-600 text-3xl font-bold mt-4">
            ₹{product.price}
          </p>

          <p className="mt-6 text-gray-600">{product.description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => qty > 1 && setQty(qty - 1)}
              className="px-3 py-1 border"
            >-</button>
            <span className="font-semibold">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="px-3 py-1 border"
            >+</button>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4 flex-wrap">
              <button
  onClick={() => {
    addToCart({
      ...product,
      quantity: Number(qty),
    });

    navigate("/checkout"); // ✅ OPEN CHECKOUT
  }}
  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
>
  Buy Now
</button>
            <button className="px-6 py-3 border rounded-lg hover:bg-red-100">
              ❤️ Wishlist
            </button>
          </div>

          {/* Delivery Info */}
          <div className="mt-6 text-sm text-gray-500 space-y-1">
            <p>🚚 Free delivery in 3–5 days</p>
            <p>🔁 7 days easy return</p>
            <p>💳 Cash on delivery available</p>
          </div>

          {/* Specs */}
          <div className="mt-8 border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Specifications</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Brand: Fossil</li>
              <li>Strap: Stainless Steel</li>
              <li>Water Resistant: 50m</li>
              <li>Warranty: 2 Years</li>
            </ul>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-semibold mb-6">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <Link key={item.id} to={`/product/${item.id}`}
              className="bg-white p-4 rounded shadow hover:shadow-lg">
              <img src={item.image} className="rounded" />
              <p className="mt-2 font-semibold">{item.name}</p>
              <p className="text-indigo-600 font-bold">₹{item.price}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* STICKY MOBILE CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t p-4 flex justify-between md:hidden">
        <span className="font-semibold">₹{product.price}</span>

           <button
  onClick={handleAddToCart}
  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
>
  Add to Cart
</button>
</div>

    </div>
  );
};

export default Product;
