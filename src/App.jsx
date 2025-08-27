import { Route,Routes } from "react-router-dom";
import Home from "./pages/Home"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Explore from "./pages/Explore";
import Login from "./pages/login"


function App()
{
  return(
    <div>
        <Navbar/>
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="explore" element={<Explore/>}/> 
         <Route path="login" element={<Login/>}/>     
      </Routes>
       <Footer/>
      
    </div>
  )
}

export default App;