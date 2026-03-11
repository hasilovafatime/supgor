import { useState, useEffect } from "react"; 
import { Link, useParams } from "react-router-dom";
import { useCart } from "react-use-cart";
import supabase  from "../../../utils/supabase"; 
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("Supgor")
        .select("*")
        .eq("id", id)
        .single(); 

      if (error) {
        console.error("Xəta:", error.message);
        toast.error("Məhsul tapılmadı!");
      } else {
        setProduct(data);
      }
      setLoading(false);
    };

    fetchSingleProduct();
  }, [id]);

  if (loading) {
    return <div className="load-container">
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
          </div>;
  }

  if (!product) {
    return <h2 className="text-center mt-5">Məhsul tapılmadı!</h2>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img 
            src={product.image} 
            className="img-fluid rounded shadow" 
            style={{ height: "500px", width: "100%", objectFit: "cover" }} 
            alt={product.title} 
          />
        </div>
        <div className="col-md-6">
          <h1>{product.title}</h1>
          <div className="rate d-flex align-items-center gap-2">
            <i className="fa-solid fa-star text-warning"></i>
            <p className="mb-0">({product.rating?.rate || 0})</p>
          </div>
          <h6 className="mt-3 text-muted">{product.description}</h6>
          
          <div className="sale my-4">
            <h3 className="text-success" style={{ fontSize: "50px" }}>
              {product.discountprice} $
            </h3>
            <h5 className="text-muted text-decoration-line-through">
              {product.price} $
            </h5>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <button
              className="btn text-white px-5"
              style={{ backgroundColor: "rgb(6,76,80)", height: "45px", width: "260px" }}
              onClick={() => {
                addItem(product);
                toast.success("Added to cart!");
              }}
            >
              Add to cart
            </button>
            <Link to="/product">
              <button
                style={{
                  width: "270px",
                  height: "45px",
                  border: "none",
                  borderRadius: "5px",
                  backgroundColor: "rgb(45, 121, 85)",
                  color: "white",
                }}
              >
                Go back
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;