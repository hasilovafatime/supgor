import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useCart } from "react-use-cart";
import Swal from 'sweetalert2';

const Basket = () => {
    const {
    isEmpty,
    totalUniqueItems,
    cartTotal,
    emptyCart,
    items,
    updateItemQuantity,
    removeItem,
  } = useCart();


const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        removeItem(id);
        Swal.fire(
          "Deleted!",
          "The product has been deleted.",
          "success"
        );
      }
    });
  };


  if (isEmpty) return <Link to="/product">
    <img src="https://ps.w.org/woo-cart-abandonment-recovery/assets/icon-256x256.gif?rev=3370405"  width={350} height={350} style={{display:'flex',alignSelf:'center',justifySelf:'center',paddingTop:'30px',borderRadius:'50%' }} />
    </Link> ;

  return (
    <div>
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>Cart ({totalUniqueItems} types of product)</h3>
          </div>
<table className="table">
  <thead>
    <tr>
        <th scope="col">#</th>
      <th scope="col">Image</th>
      <th scope="col">Title</th>
      <th scope="col">Price</th>
      <th scope="col">Quantity</th>
      <th scope="col">Delete</th>
    </tr>
  </thead>
  <tbody>
    {items.map((item,index)=>(
<tr key={item.id}>
      <th scope="row">{index+1}</th>
      <td>
        <img src={item.image} width={100} height={100}/>
      </td>
      <td>{item.title}</td>
      <td>{(item.discountprice * item.quantity).toFixed(2)}</td>
      <td>
        <button type="button" className="btn btn-success"  onClick={() =>{ updateItemQuantity(item.id, (item.quantity ?? 0) - 1);toast.error("Quantity Decreased! 📉", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });}}>-</button>
        <span>{item.quantity}</span>
        <button type="button" className="btn btn-success" onClick={() =>{ updateItemQuantity(item.id, (item.quantity ?? 0) + 1); toast.success("Quantity updated! 🚀", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });}}>+
    
    </button>
      </td>
      <td><button type="button" className="btn btn-danger" onClick={() => handleDelete(item.id)}><i className="fa-regular fa-trash-can"></i></button></td>
    </tr>
    ))}
    </tbody>
</table>
<button className="btn btn-danger" onClick={() => emptyCart()}>Clear All </button>
<p><span>Total Price:</span> {cartTotal.toFixed(2)}$</p>
        </div>
  <ToastContainer/>
    </div>
  )
}

export default Basket