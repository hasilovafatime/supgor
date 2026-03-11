
import { Link } from "react-router-dom"

const Dashboard = () => {
  return (
    <div className="d-flex align-items-center justify-content-center my-5">
        <Link className="btn btn-success" to="/dashboard/product"><img src="https://img.freepik.com/free-vector/set-food-white-background_1308-25753.jpg?semt=ais_hybrid&w=740&q=80" style={{width:'250px',height:'300px',filter: 'brightness(0.7) contrast(0.9)'}}/></Link>
        <Link className="btn btn-info ms-3" to="/dashboard/category"><img src="https://brockco.com/wp-content/uploads/2021/02/Food-Groups.jpg" style={{width:'250px',height:'300px',filter: 'brightness(0.6) contrast(0.9)'}}/></Link>
    </div>
  )
}

export default Dashboard