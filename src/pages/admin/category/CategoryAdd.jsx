
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { categoryAddAction } from '../../../tools/actions/categoryAction';

const CategoryAdd = () => {
    const [name, setName] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleAdd = (e) => {
        e.preventDefault();
        const newCategory = {
            id: Date.now(),
            title:name
        };

        dispatch(categoryAddAction(newCategory));
        navigate('/dashboard/category');
    };

    return (
        <div className="d-flex align-items-center justify-content-center flex-column">
            <h1 className='my-5'>Add Category</h1>
            <div className="col-6 shadow p-4 rounded">
                <form onSubmit={handleAdd}>
                    <div className="mb-3">
                        <label className="form-label">Category Name</label>
                        <input 
                            onChange={e => setName(e.target.value)} 
                            required 
                            type="text" 
                            className="form-control" 
                            placeholder="Categories"
                        />
                    </div>
                    <button type="submit" className="btn btn-dark w-100">Add Category</button>
                </form>
            </div>
        </div>
    );
}

export default CategoryAdd;