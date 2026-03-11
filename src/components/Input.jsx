
const Input = ({ activeCategory, showProducts, category = [] }) => {
  return (
    <div className="boxinput">
      <h5>Product Categories</h5>
      <div className="d-flex flex-column gap-2">
        {category.map((cat, index) => {
          const catName = typeof cat === 'object' ? cat.title : cat;
          const catId = typeof cat === 'object' ? cat.id : index;

          return (
            <label key={catId} className="d-flex align-items-center gap-2" style={{cursor: 'pointer'}}>
              <input
                type="checkbox"
                checked={activeCategory === catName} 
                onChange={() => showProducts(catName)}
              />
              {catName}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default Input;