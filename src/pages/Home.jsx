import "./Home.css"
import { useNavigate } from "react-router-dom";
function Home(){

  const navigate = useNavigate();
  const handleExploreClick = ()=>{
    navigate("/explore");
  }
  const handleUploadRecipeClick = ()=>{
    navigate("/upload");
  }
  return(
    <div className="hero-section">
      <div className="heading">
      <h1> WELCOME TO <span>FLAVORVERSE!</span></h1>
      <img src="https://png.pngtree.com/png-clipart/20220917/original/pngtree-happy-chef-cook-png-image_8620677.png"  width="80px" height="80px" alt="" />
      </div>
      <p>Discover a world of flavors with our Recipe Finder App! Whether you’re craving a quick snack or a hearty meal, simply search from our collection of delicious recipes and get step-by-step instructions right at your fingertips. Cook smarter, eat better, and bring tasty moments to your kitchen every day.</p>
      <div className="buttons">
        <button onClick={handleExploreClick}>Explore Now</button>
        {/* <button onClick={handleUploadRecipeClick}>Upload  recipe</button> */}
      </div>
    
    </div>
  )
}

export default Home;

