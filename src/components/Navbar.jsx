import "./Navbar.css"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar()
{
  const navigate = useNavigate();
  const SignInhandler =()=>{
    navigate("/login")
  }
  return(
    <div className="navbar">
     <div className="left">
      <img src="https://www.pngmart.com/files/22/Fork-PNG-Picture.png" width="50px" height="50px" alt="logo"/>
      <p>Flavorverse</p>
     </div>
     <div className="middle">
      <Link to="/">Home</Link>
      <Link to="/explore">Explore</Link>
      {/* <Link to="/upload">UploadRecipe</Link>   */}
     </div>
     <div className="right">
      <button onClick={SignInhandler}>Sign In</button>
      <img src="https://www.pngall.com/wp-content/uploads/5/Profile-PNG-File.png" width="40px" height="40px" alt="profile" />
     </div>  
    </div>
  )
}
export default Navbar;