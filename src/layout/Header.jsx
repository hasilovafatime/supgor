import { Link, NavLink, useNavigate } from "react-router"
import { useCart } from "react-use-cart";

const Header = ({mode,changeMode}) => {
  const { totalItems } = useCart();
  const navigate = useNavigate();


  return (
    <div>
      <div className="box">
        <p>FREE delivery & 40% Discount for next 3 orders! Place your 1st order in.</p>
      </div>
      <div className="search  " style={{backgroundColor:'rgb(248,249,250)'}}>
<div className="logo">
            <img src="https://klbtheme.com/supgor/wp-content/uploads/2025/10/logo-dark-2.png"  />
          </div>
          <div className="locate">
            <button><i className="fa-solid fa-location-dot"></i></button>
            <div className="all">
<p1>All</p1>
            <p2>your location</p2>
            </div>
            
          </div>
          <div className="input">
            <input type="text"  placeholder="Search popular products..."/>
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <div className="iconpro">
<button style={{ backgroundColor: "rgb(189,235,105)" }} onClick={() => navigate("/login")}><i className="fa-regular fa-user" ></i></button>
<button><i className="fa-regular fa-heart"></i></button>
<button><i className="fa-solid fa-repeat"></i></button>
<button><i className="fa-solid fa-bag-shopping"></i></button>

          </div>
      </div>
      <nav className="navbar navbar-expand-lg ">
        <div className="container-fluid ms-4">
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link " aria-current="page" to="/">Home</NavLink>
              </li>
              
               <li className="nav-item">
                <NavLink className="nav-link" to="/product">Shop</NavLink>
              </li>
              <li className="nav-item ">
                <NavLink className="nav-link " to="/blog"  aria-expanded="false">
                  Blog
                </NavLink>
                
              </li>
              <li className="nav-item">
                <NavLink className="nav-link " to="/contact" aria-disabled="true">Contact</NavLink>
              </li>
            </ul>
             <Link to={"/register"} className='btn btn-success'><i class="fa-solid fa-user-plus"></i></Link>
            <Link to="/basket" type="button" class="btn btn-primary position-relative ms-3" >
  <i class="fa-solid fa-cart-shopping" ></i>
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{totalItems}</span>
</Link>
            <button onClick={changeMode} className="btn btn-danger ms-3">{mode==="dark" ?"🌞" :"🌛"}</button>
            <div className="percent">
              <i className="fa-solid fa-percent"></i>
              <h5><a>Best Seller</a></h5>
              <button>
                <a href="#">Sale</a>
              </button>
            </div>
          </div>
        </div>
      </nav>

    </div>
  )
}

export default Header