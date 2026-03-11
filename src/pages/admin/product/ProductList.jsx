import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {  productAddAction, productDeleteAction } from '../../../tools/actions/productAction';
import Swal from 'sweetalert2';

const ProductList = () => {
  const products = useSelector(state => state.product.allProducts) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(productAddAction());
  }, [dispatch]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This product will be permanently deleted from Supabase!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(productDeleteAction(id));
        Swal.fire(
          "Deleted!",
          "Product has been removed.",
          "success"
        );
      }
    });
  };

  const handleEdit = (id) => {
    navigate(`/dashboard/product/edit/${id}`);
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Product Management</h2>
        <Link className="btn btn-dark px-4" to="/dashboard/product/add">
          <i className="bi bi-plus-lg me-2"></i>Add New Product
        </Link>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-light">
            <tr>
              <th scope="col" style={{ width: "5%" }}>#</th>
              <th scope="col" style={{ width: "15%" }}>Image</th>
              <th scope="col" style={{ width: "35%" }}>Product Name</th>
              <th scope="col" style={{ width: "15%" }}>Price</th>
              <th scope="col" style={{ width: "15%" }}>Category</th>
              <th scope="col" style={{ width: "15%" }} className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((item, index) => (
                <tr key={item.id}>
                  <th scope="row">{index + 1}</th>
                  <td>
                    <img 
                      src={item.image || "https://via.placeholder.com/50"} 
                      className="img-thumbnail"
                      style={{ width: "60px", height: "60px", objectFit: "contain" }}
                    />
                  </td>
                  <td className="fw-semibold">{item.title}</td>
                  <td className="text-success fw-bold">${item.price}</td>
                  <td><span className="badge bg-info text-dark">{item.category}</span></td>
                  <td>
                    <div className="d-flex justify-content-center gap-2">
                      <button 
                        className="btn btn-outline-warning btn-sm" 
                        onClick={() => handleEdit(item.id)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-outline-danger btn-sm" 
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-5 text-muted">
                  No products found. Start by adding one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;