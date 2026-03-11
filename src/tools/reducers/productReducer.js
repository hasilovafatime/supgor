
const initialState = {
  allProducts: [],
  products: [],
  activeCategory: "All"
};

export const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case "GET_PRODUCTS":
      return {
        ...state,
        allProducts: action.payload,
        products: action.payload
      };

    case "CREATE_PRODUCT":
      const addedList = [...state.allProducts, action.product];
      return {
        ...state,
        allProducts: addedList,
        products: addedList
      };

    case "EDIT_PRODUCT":
      const updatedList = state.allProducts.map(item => 
        item.id === action.id ? { ...item, ...action.update } : item
      );
      return {
        ...state,
        allProducts: updatedList,
        products: updatedList
      };

    case "DELETE_PRODUCT":
      const filteredList = state.allProducts.filter(p => p.id !== action.id);
      return {
        ...state,
        allProducts: filteredList,
        products: filteredList
      };

    default:
      return state;
  }
};