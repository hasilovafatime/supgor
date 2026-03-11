const initialState = [
  "All", "Bakery", "Beverages", "Dairy & Eggs", 
  "Deli", "Frozen Foods", "Fruits & Vegetables", 
  "Healthcare", "Meat & Seafood", "Snacks"
];

export const categoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case "CREATE_CATEGORY":
      return [...state, action.category];

    case "DELETE_CATEGORY":
      return state.filter(cat => cat.id !== action.id);

    default:
      return state;
  }
};