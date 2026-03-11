import { combineReducers, createStore, applyMiddleware } from "redux"; // applyMiddleware əlavə et
import { thunk } from "redux-thunk"; // thunk-u import et
import { productReducer } from "../reducers/productReducer";
import { categoryReducer } from "../reducers/categoryReducer";

const rootReducer = combineReducers({
    product: productReducer,
    category: categoryReducer
});

// applyMiddleware vasitəsilə thunk-u store-a bağlayırıq
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;