import { useState } from 'react';
import Swal from 'sweetalert2';

const ProductForm = ({ formData, editdata }) => {
  const [image, setImage] = useState(editdata ? editdata.image : "");
  const [title, setTitle] = useState(editdata ? editdata.title : "");
  const [price, setPrice] = useState(editdata ? editdata.price : "");
  const [discountprice, setDiscountPrice] = useState(editdata ? editdata.discountprice : "");
  const [description, setDescription] = useState(editdata ? editdata.description : "");
  const [category, setCategory] = useState(editdata ? editdata.category : "Bakery");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() || !price || !discountprice || !description.trim()) {
      Swal.fire({
        title: 'Oops...',
        text: 'Please fill all fields',
        icon: 'warning',
      });
      return;
    }

    const productData = {
      title:title,
      price: parseFloat(price),
      discountprice: parseFloat(discountprice),
      description,
      category,
      image,
      rating: editdata ? editdata.rating : { rate: 0, count: 0 }
    };
    if (editdata) {
      productData.id = editdata.id;
    }

    formData(productData);
  };

  return (
    <div className="col-8 col-md-6 mb-5">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input value={image} onChange={e => setImage(e.target.value)} type="text" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} type="text" className="form-control" />
        </div>
        <div className="row">
          <div className="col-6 mb-3">
            <label className="form-label">Price</label>
            <input value={price} onChange={e => setPrice(e.target.value)} type="number" step="0.01" className="form-control" />
          </div>
          <div className="col-6 mb-3">
            <label className="form-label">Discount Price</label>
            <input value={discountprice} onChange={e => setDiscountPrice(e.target.value)} type="number" step="0.01" className="form-control" />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
             <option value="Bakery">Bakery</option>
             <option value="Beverages">Beverages</option>
             <option value="Dairy & Eggs">Dairy & Eggs</option>
             <option value="Fruits & Vegetables">Fruits & Vegetables</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="form-control" rows="3"></textarea>
        </div>
        <button type="submit" className="btn btn-dark w-100">{editdata ? "Update Product" : "Add Product"}</button>
      </form>
    </div>
  );
};

export default ProductForm;