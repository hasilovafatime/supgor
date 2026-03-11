
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { categoryDelete } from '../../../tools/actions/categoryAction';

const CategoryList = () => {
    const categories = useSelector(p => p.category);
    const dispatch = useDispatch();

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Category List</h1>
                <Link  to="/dashboard/category/add"><button  style={{backgroundColor:'rgb(6,78,80)',color:'white',width:'150px',height:'50px',border:'none',borderRadius:'20px'}}>Add New Category</button></Link>
            </div>

            <table className="table table-hover shadow-sm">
                <thead className="table-dark" >
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Category Name</th>
                        <th scope="col" className="text-end">Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.length > 0 ? (
                        categories.map((item, index) => (
                            <tr key={item.id}>
                                <th scope="row">{index + 1}</th>
                                <td className="text-capitalize">{item.title}</td>
                                <td className="text-end">
                                    <button 
                                        className='btn btn-danger btn-sm' 
                                        onClick={() => dispatch(categoryDelete(item.id))}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className="text-center py-4">No categories found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default CategoryList;