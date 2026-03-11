import ProductForm from "./ProductForm";
import { useDispatch, useSelector } from "react-redux";
import { productEditAction } from "../../../tools/actions/productAction";
import { useParams, useNavigate } from "react-router-dom";

const ProductEdit = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const findProduct = useSelector(state => 
    state.product.allProducts.find(p => p.id.toString() === id.toString())
  );

  const handleUpdate = async (updatedData) => {
    await dispatch(productEditAction(id, updatedData));
    navigate("/dashboard/product");
  };

  if (!findProduct) return <h2 className="text-center my-5">Məhsul tapılmadı...</h2>;

  return (
    <div className="container d-flex align-items-center justify-content-center flex-column">
      <h1 className='my-5 text-warning'>Edit Product</h1>
      <ProductForm 
        editdata={findProduct} 
        formData={handleUpdate} 
      />
    </div>
  );
};

export default ProductEdit;