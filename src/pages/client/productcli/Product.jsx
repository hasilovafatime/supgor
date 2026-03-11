import { useState, useEffect } from "react";
import { useCart } from "react-use-cart";
import supabase from "../../../utils/supabase"; 
import Input from "../../../components/Input";
import { Link } from "react-router";
import 'react-toastify/dist/ReactToastify.css';
import { Bounce, toast, ToastContainer } from "react-toastify";

const categoryList = ["All", "Bakery", "Beverages", "Dairy & Eggs", "Deli", "Frozen Foods", "Fruits & Vegetables", "Healthcare", "Meat & Seafood", "Snacks"];

const Product = () => {
  const [items, setItems] = useState([]); 
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  
  const { addItem } = useCart();

  const fetchSupgorData = async () => {
    setLoading(true);
    let query = supabase.from("Supgor").select("*");

    if (activeCategory !== "All") {
      query = query.eq("category", activeCategory);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase xətası:", error.message);
      toast.error("Məlumatlar gətirilə bilmədi.");
    } else {
      setItems(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSupgorData();
  }, [activeCategory]);

  const handleAddToCart = async (item) => {
    addItem(item);

    const { error } = await supabase
      .from("Basket") 
      .insert([
        { 
          product_id: item.id, 
          title: item.title, 
          price: item.discountprice,
          image: item.image
        }
      ]);

    if (error) {
      console.error("Bazaya yazıla bilmədi:", error.message);
      toast.error("Baza xətası: " + error.message);
    } else {
      toast.success(`${item.title} added to cart & database! 🛒`, {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
        transition: Bounce,
      });
    }
  };
  return (
    <main>
      <Input
        category={categoryList}
        activeCategory={activeCategory}
        showProducts={(cat) => setActiveCategory(cat)}
      />
      
      <div className="container-fluid pt-5">
        {loading ? (
          <div className="load-container">
  <div class="dot-spinner">
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
    <div class="dot-spinner__dot"></div>
</div>
          </div>
        
        ) : (
          <div className="row g-4">
            {items.map(item => (
              <div key={item.id} className="col-12 col-md-4 col-sm-6">
                <div className="card h-100">
                  <img 
                    src={item.image} 
                    className="card-img-top" 
                    alt={item.title} 
                    style={{height: '250px'}} 
                  />
                  <div className="card-body">
                    <div className="star">
                      <i className="fa-solid fa-star text-warning"></i>
                      <span> ({item.rating?.rate || 0})</span>
                    </div>
                    <h4 className="mt-2">{item.title}</h4>
                    <p className="text-muted small text-truncate">{item.description}</p>
                    <div className="price">
                      <p className="mb-0 fw-bold text-success">{item.discountprice}$</p>
                      <span className="text-decoration-line-through text-muted">{item.price}$</span>
                    </div>
                    <div className="linkbt mt-3" style={{display:'flex', gap:'10px'}}>
                      <button 
                        type="button" 
                        className="btn btn-danger w-100" 
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to cart
                      </button>
                      <Link
                        to={`/product/${item.id}`} 
                        className="btn btn-success w-100"
                        style={{display:"flex", alignItems:"center", justifyContent:"center"}}
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ToastContainer />
    </main>
  );
};

export default Product;