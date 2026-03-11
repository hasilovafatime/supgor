
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flip, toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../../../assets/css/register.css';
import Swal from 'sweetalert2';

const Register = () => {
  const [showPassword, setshowPassword] = useState(false);
  const [userName, setuserName] = useState("");
  const [password, setPassword] = useState("");
  const[email,setEmail]=useState("");
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://mocki.io/v1/22522818-cc1d-4f1e-b6d3-8cbf3d1b1f23')
      .then((res) => {
        setData(res.data);
      });
  }, []);

  const submitRegister = () => {
    if (userName.trim() === '' || password.trim() === '' || email.trim() ==='') {
      Swal.fire({
        title: 'Fields cannot be empty!',
        text: 'Please fill in all the required fields.',
        icon: 'warning',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    const userExists = data.find(user => 
      user.name.toLowerCase() === userName.trim().toLowerCase()
    );

    if (userExists) {
      toast.error('Username already exists!', {
        position: "top-center",
        theme: "colored", 
        autoClose: 2000,
        transition: Flip,
      });
    } else {
      Swal.fire({
        title: 'Success!',
        text: 'Registration complete. Redirecting to login...',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        navigate("/login");
      });
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="heroinput">
        <div className="boxin">
          <h3>Register</h3> 
          <div className="user">
            <input 
              type="text" 
              placeholder=" Username" 
              value={userName} 
              onChange={(e) => setuserName(e.target.value)} 
            />
            <i className="fa-solid fa-user" style={{ position: 'absolute', left: '84%', top: '20%' }}></i>
          </div>
          <div className="email">
            <input type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Email"
            />
            <i class="fa-solid fa-envelope"  style={{ position: 'absolute', left: '84%', top: '35%' }}></i>
          </div>
          <div className="pass">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Create password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <i 
              className={showPassword ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"} 
              style={{ position: 'absolute', left: '84%', top: '50%' }}
              onClick={() => setshowPassword(!showPassword)}
            ></i>
          </div>
          <div className="newpass">
            <input type={showPassword ? "text" : "password"}  placeholder="Confirm password"
            value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <i 
              className={showPassword ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"} 
              style={{ position: 'absolute', left: '84%', top: '64%' }}
              onClick={() => setshowPassword(!showPassword)}
            ></i>
          </div>
          
          <button type="submit" onClick={submitRegister}>
            <span>Sign Up</span>
          </button>
          
          <p>Already have an account? <span onClick={() => navigate("/login")} style={{cursor: 'pointer', color: 'blue'}}>Login</span></p>
        </div>
      </div>
    </>
  );
}

export default Register;