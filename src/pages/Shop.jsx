import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/Woo"; 
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";



const watchData = [
  { id: 1, name: "Rolex Submariner", price: 129999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
  { id: 2, name: "Apple Watch Ultra", price: 89999, image: "https://images.unsplash.com/photo-1544117519-31a4b719223d" },
  { id: 3, name: "Casio G-Shock", price: 15999, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1" },
 { id: 4, name: "Titan Classic", price: 5999, image: "https://www.therevolverclub.com/cdn/shop/files/90450b13-ad1b-4fa9-be9b-37c5b347b341.jpg?v=1691563358&width=1200"},
{ id: 5,name: "Fossil Chronograph",price: 12999,image: "https://www.gearhouseclearance.com/ebay/images/2025/fossil_mens_flynn_2_gd_sm.jpg"},
{id:6,name:"Teddy Baldassarre",price:7999,image:"data:image/jpeg;base64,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"},
{id: 7,name: "Rolex",price: 12999,image: "https://s3.ap-southeast-1.amazonaws.com/images.deccanchronicle.com/dc-Cover-ghqf8mic0s99t6d8l2cscibsf7-20230517153149.Medi.jpeg"},
{id: 8,name: "Titan Edge",price: 9999,image: "https://cdn.shopify.com/s/files/1/0595/5053/1637/files/1696NC01_2_ce7afb65-5143-428e-b443-eac51d35b322.jpg?v=1739433274"},
{id: 9,name: "MeisterSinger",price: 6999,image: "https://watchspace.co.uk/wp-content/uploads/2013/06/ashampoo_snap_2013-06-29_21h35m01s_026_.jpg?w=863"},
{id: 10,name: "Casio",price: 15999,image: "https://i0.wp.com/www.startupopinions.com/wp-content/uploads/2019/04/Casio.jpg?resize=627%2C896&ssl=1"},
{id: 12,name: "Casio Wf50m",price: 18999,image: "https://images.freekaamaal.com/post_images/1658398476.webp"},
{id: 11,name: "Mimo",price: 5999,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa4LVhHWCBSwprq3Sxw4V3O23Qx3bYuYu5tg&s"},
{id: 13,name: "Mimo Ocean",price: 8999,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTElVnoOy22S4pJ5ui3IE6H6KQXP8x96sl9BA&s"},
{id: 14,name: "Ethos",price: 29999,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/09/Breitling-Navitimer-Automatic-Movement-Steel-case-Sapphire-Crystal-Brown-leather-strap-Masthead-Mobile.jpg"},
{id: 15,name: "Patek Philippe",price: 5599,image: "https://www.swisswatchexpo.com/thewatchclub/wp-content/uploads/2024/02/Patek-Philippe-Nautilus-Chronograph-Blue-Dial-Steel-Mens-Watch-59801A-1200x823.jpg"},
{id: 16,name: "Jacob Go",price: 88999,image: "https://www.luxurybazaar.com/grey-market/wp-content/uploads/2024/02/jacob-twin-turbo.jpg"},
{id: 17,name: "World 45",price: 44999,image: "https://cdn.shopify.com/s/files/1/0278/9723/3501/files/36-Bovet-Brands.jpg"},
{id: 18,name: "Hublot",price: 22299,image: "https://cdn.shopify.com/s/files/1/0278/9723/3501/files/20-Hublot-Brands.jpg?v=1650986874"},
{id: 19,name: "Jacob Go",price: 32199,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/09/JacobCo-The-World-Is-Yours-Dual-Time-Zone-small-seconds-rose-gold-case-12.jpg?tr=q-70"},
{id: 20,name: "Arnold&Son",price: 7599,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/09/Arnold-Son-Perpetual-Moon-41.5-Red-Gold.jpg"},
{id: 21,name: "Hublot 63",price: 65499,image: "https://cdn.luxe.digital/media/2020/05/21140728/best-luxury-watch-brands-hublot-luxe-digital.jpg"},
{id: 22,name: "Piaget",price: 4299,image: "https://www.darveys.com/blog/wp-content/uploads/2024/05/worlds-most-expensive-watch-brands-Piaget-1.jpg"},
{id: 23,name: "G-shock",price: 5899,image: "https://timeavenue.com/wp-content/uploads/2025/10/Big-Bang-20th-Anniversary-All-Bl-1-1024x682.jpg"},
{id: 24,name: "bb-go",price: 7799,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7KcDpV7AOGrSK78QeJ6Au7puGLE6onU02IA&s"},
{id: 25,name: "Audemars Piguet",price: 8899,image: "https://www.jamesedition.com/stories/wp-content/uploads/2021/05/7_audemars.jpeg"},
{id: 26,name: "Chrono24",price: 6699,image: "https://magazine.chrono24.com/cdn-cgi/image/f=auto,metadata=none,q=65/2024/10/Ulysse-Nardin-Royal-Blue-Tourbillon-1024x768.jpeg"},
{id: 27,name: "Chrono Hunter",price: 5699,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxU-HJxwKWYv2MW1Fk7adZSOYRJBMqRfY9rA&s"},
{id: 28,name: "Blancpain",price: 8799,image: "https://images.watchfinder.co.uk/images/watchfinderimages/media/articles/0/2022/12/20/Blancpain.jpg"},
{id: 29,name: "Patek Philippe",price: 9299,image: "https://cdn.shopify.com/s/files/1/0278/9723/3501/files/Patek-Philippe-Grandmaster-Chime-2.jpg?v\u003d1651689841"},
{id: 30,name: "Tachymetre",price: 23000,image: "https://moneyinc.com/wp-content/uploads/2016/06/Tag-Heuer-750x446.jpg"},
{id: 31,name: "Jacob Go",price: 41200,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/09/JacobCo-Epic-X-manually-wound-skeleton-monocoque-watch-Titanium-100m-water-resistance-Buckle-sapphire-glass-Honeycomb-strap-6-1.jpg?tr=q-70"},
{id: 32,name: "IWC",price: 4712,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/04/IWC-Portugieser-Grande-Complication-top-10-expensive-watches-1.jpg?tr=q-70"},
{id: 33,name: "Breitling",price: 9451,image: "https://the1916company-net.imgix.net/media-manager/prod/upload/customrecord_rsm_im_vsn_list/a32398b51l1a1/20251023_055241_729_PM_Breitling_NFL_A32398B51L1A1.png?fmt=png"},
{id: 34,name: "OG",price: 6685,image: "https://cdn.shopify.com/s/files/1/0595/5053/1637/files/Diesel_Mega_Chief_480x480.jpg?v=1731171710"},
{id: 35,name: "Portugieser",price: 7564,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/04/IWC-Portugieser-Grande-Complication-top-10-expensive-watches-2.jpg?tr=q-70"},
{id: 36,name: "Breitling",price: 5623,image: "https://cdn4.ethoswatches.com/the-watch-guide/wp-content/uploads/2023/09/Breitling-Chronomat-1.jpg?tr=q-70"},
{id: 37,name: "Rolex OG",price: 77788,image: "https://s3.ap-southeast-1.amazonaws.com/images.deccanchronicle.com/dc-Cover-ghqf8mic0s99t6d8l2cscibsf7-20230517153149.Medi.jpeg"},
{id: 38,name: "Off-OG",price: 9452,image: "https://5.imimg.com/data5/ZC/ZW/IG/SELLER-25931381/bbb111-500x500.jpg"},
{id: 39,name: "Versace",price: 7889,image: "https://static.helioswatchstore.com/media/catalog/product/v/e/vevk00620_1.jpg"},
{id: 40,name: "Daniel Klein",price: 9874,image: "https://asset20.ckassets.com/thegoodlookbook/wp-content/uploads/sites/2/2022/06/Fastrack-4-1024x512.jpg"},
{id: 41,name: "Business OG",price: 25000,image: "https://akm-img-a-in.tosshub.com/businesstoday/images/photo_gallery/201609/watch1_091716044430.jpg?size=686:*"},
{id: 42,name: "Super OG",price: 49999,image: "https://superwatchman.com/wp-content/uploads/2023/01/12032021_WV_03.webp"},
{id: 43,name: "Bvlgari",price: 42999,image: "https://www.darveys.com/blog/wp-content/uploads/2024/05/worlds-most-expensive-watch-brands-Bvlgari-1.jpg"},
{id: 44,name: "Piaget OG",price: 46999,image: "https://www.darveys.com/blog/wp-content/uploads/2024/05/worlds-most-expensive-watch-brands-Piaget-1.jpg"},

 
];

const Shop = () => {
  const [products, setProducts] = useState([]); 
  const [watches, setWatches] = useState(watchData); 
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  
  useEffect(() => {
    API.get("/products", { params: { per_page: 50 } })
      .then(res => {
        if (res.data.length > 0) setProducts(res.data);
      })
      .catch(err => console.error("Woo Error:", err))
      .finally(() => setLoading(false));
  }, []);

 
  const displayProducts = products.length > 0 ? products.map(p => ({
    id: p.id,
    name: p.name,
    price: parseInt(p.price),
    image: p.images?.[0]?.src || "https://via.placeholder.com/300"
  })) : watches;

  
  const filteredProducts = displayProducts
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "high") return b.price - a.price;
      if (sort === "low") return a.price - b.price;
      return 0;
    });

    const { addToCart } = useCart();
const navigate = useNavigate();


  return (
    <div className="bg-gray-100 min-h-screen">
      {/* NAVBAR */}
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

      
      <div className="max-w-7xl mx-auto px-8 py-40 flex flex-col md:flex-row justify-between gap-4">
        <input
          type="text"
          placeholder="Search watches..."
          className="p-3 border rounded w-full md:w-1/2"
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          onChange={(e) => setSort(e.target.value)}
          className="p-3 border rounded w-full md:w-1/4"
        >
          <option value="">Sort By</option>
          <option value="high">Price: High → Low</option>
          <option value="low">Price: Low → High</option>
        </select>
      </div>

    
      <div className="max-w-7xl mx-auto px-6 py-20 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pb-20">
        {loading ? (
          <p className="text-center text-gray-600 mt-10">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="h-56 w-full object-cover rounded-t-xl" />
              <div className="p-4">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-indigo-600 font-bold text-xl mt-2">₹{product.price}</p>
              <button
  onClick={() => {
    addToCart(product);
    navigate("/checkout");
  }}
  className="mt-4 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
>
  Buy Now
</button>

              
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Shop;
