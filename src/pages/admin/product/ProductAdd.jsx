import  { useState } from "react";
import { useDispatch } from "react-redux";
import { productAddAction } from "../../../tools/actions/productAction";
import { useNavigate } from "react-router-dom"; 
import ProductForm from "./ProductForm";

const ProductAdd = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (fd) => {
    setLoading(true); 
    try {
      await dispatch(productAddAction(fd));
      
      navigate("/products"); 
    } catch (err) {
      console.error("Məhsul əlavə edilərkən xəta:", err);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="product-add-page">
      <div className="container d-flex align-items-center justify-content-center flex-column">
        <h1 className='my-5 text-primary'>New Product</h1>
        
        {loading ? (
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        ) : (
          <ProductForm formData={handleFormSubmit} />
        )}

        <button 
          className="btn btn-secondary mt-3" 
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default ProductAdd;