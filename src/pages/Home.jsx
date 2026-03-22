import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/Woo";
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";


const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/products", { params: { per_page: 6 } })
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (

        
    <div className="bg-gray-50 min-h-screen"> 
    
   <div className="w-full bg-blue-600 text-white shadow-md fixed top-0">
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


      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight text-gray-900 py-20 px-6">
            Discover <span className="text-indigo-600">Premium Products</span> <br />
            For Your Lifestyle
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Shop high-quality products at unbeatable prices. Fast delivery & trusted brands.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/shop"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Shop Now
            </Link>
            <Link to="/Product"
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

       
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="Shopping"
            className="rounded-2xl shadow-lg"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow">
            ⭐ Trusted by 10k+ customers
          </div>
        </div>

      </section>

     
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Latest Products
        </h2>
        <p className="text-center text-gray-500 mt-3">
          Handpicked items just for you
        </p>
        <div className="text-center mt-6">
        <Link to="/Shop" className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">Products</Link>
        </div>

        {loading && (
          <p className="text-center mt-10 text-gray-600">Loading products...</p>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              {/* Image */}
              <img
                src={product.images?.[0]?.src || "https://via.placeholder.com/300"}
                alt={product.name}
                className="h-56 w-full object-cover"
              />

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 truncate">
                  {product.name}
                </h3>

                <p className="text-indigo-600 font-bold text-xl mt-2">
                  ₹{product.price || "N/A"}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="inline-block mt-4 text-sm font-medium text-indigo-600 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

           <footer className="bg-blue-600 text-white mt-20 ">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold">WATCHO</h2>
          <p className="mt-4 text-sm text-blue-100">
            Premium watches for modern lifestyle. Quality, style and trust in one place.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2 text-blue-100">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/shop" className="hover:text-white">Shop</Link>
            <Link to="/product" className="hover:text-white">Products</Link>
            <Link to="/checkout" className="hover:text-white">Checkout</Link>
          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-5 text-2xl">
            <a href="https://wa.me/918169922898" className="hover:text-green-400"><FaWhatsapp /></a>
            <a href="https://www.instagram.com/bhushan.kudkar?igsh=MW95ejRhNjN2eHNkaw==" className="hover:text-pink-400"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/bhushan-kudkar-37b342372?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-blue-200"><FaLinkedin /></a>
            <a href="https://github.com/bhushan-28" className="hover:text-gray-300"><FaGithub /></a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-blue-500 text-center py-4 text-sm text-blue-100">
        © {new Date().getFullYear()} WATCHO. All rights reserved.
      </div>
    </footer>
    </div>

   
  );
};

export default Home;
