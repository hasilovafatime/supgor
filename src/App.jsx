import { BrowserRouter, Route, Routes } from "react-router"
import Header from './layout/Header'
import Footer from './layout/Footer'
import Contact from "./pages/Contact"
import Blog from "./pages/Blog"
import { useState } from "react"
import Basket from "./pages/Basket"
import ProductDetails from "./pages/client/productcli/ProductDetails"
import Home from "./pages/client/Home"
import NotfoundPage from "./pages/client/NotfoundPage"
import Product from "./pages/client/productcli/Product"
import Login from "./pages/client/auth/Login"
import Dashboard from "./pages/admin/Dashboard"
import Register from "./pages/client/auth/Register"
import ProductAdd from "./pages/admin/product/ProductAdd"
import ProductList from "./pages/admin/product/ProductList"
import CategoryAdd from "./pages/admin/category/categoryAdd"
import CategoryList from "./pages/admin/category/categoryList"
import ProductEdit from "./pages/admin/product/ProductEdit"
import Test from "./Test"

const App = () => {
  const [mode, setMode] = useState("light");

  const changeMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };
  return (
    <>
    <div className={mode==="dark"?"darkmode":"lightmode"}>
<BrowserRouter>
<Header mode={mode} changeMode={changeMode}/>
<Routes>
  
  <Route path="/" element={<Home/>}/>
  <Route path="/contact" element={<Contact/>}/>
  <Route path="/product" element={<Product/>}/>
  <Route path="/blog" element={<Blog/>}/>
  <Route path="/test" element={<Test/>}/>

<Route path="/product/:id" element={<ProductDetails/>}/>
  <Route path='/login' element={<Login />}></Route>
  <Route path='/register' element={<Register />}></Route>
 <Route path='/dashboard/product' element={<ProductList />}></Route>

          <Route path='/dashboard/product/add' element={<ProductAdd />}></Route>
          <Route path='/dashboard/product/edit/:id' element={<ProductEdit />}></Route>

          <Route path='/dashboard/category/add' element={<CategoryAdd />}></Route>
          <Route path='/dashboard/category' element={<CategoryList />}></Route>

          <Route path='/dashboard' element={<Dashboard />}></Route>
<Route path="/basket" element={<Basket/>}/>
  <Route path="*" element={<NotfoundPage/>}/>

</Routes>
<Footer mode={mode} changeMode={changeMode}/>
</BrowserRouter>
    </div>

    </>
  )
}

export default App;