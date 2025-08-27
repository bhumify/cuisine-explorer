
import "./Explore.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useState,useEffect } from "react";
import RecipeCard from "../components/RecipeCard"

function Explore()
{
  const[searchTerm,setSearchTerm] = useState("");
  const[recipes,setRecipes] = useState([]);
  const[cuisines,setCuisines] = useState([]);
  const[categories,setCategories] = useState([]);
  const[selectedCuisine,setSelectedCuisine] = useState(null);
  const[status, setStatus] = useState("idle");
  const[selectedCategory,setSelectedCategory] = useState(null);
  const[showCuisines,setShowCuisines] = useState(false);
  const[showCategories,setShowCategories]= useState(false);
  const[error,setError] = useState(null);
  const[detailsMap,setDetailsMap]=useState({});
  const[visibleDetailsIds,setVisibleDetailsIds] = useState([]);
  const[allRecipes,setAllRecipes] = useState([]);
  const[visibleCount,setVisibleCount] = useState(6);


  //fetch cuisines
  useEffect(()=>{
    const url="https://www.themealdb.com/api/json/v1/1/list.php?a=list";
    fetch(url)
    .then((res)=>res.json())
    .then(data=>{
      if(data.meals){
        setCuisines(data.meals);
      }
    })
    .catch(error=>{
      console.error("error fetching cuisines",error)
    });
  },[])


  


  //fetching categories
  useEffect(()=>{
    const url="https://www.themealdb.com/api/json/v1/1/categories.php"
    fetch(url)
    .then((res)=>res.json())
    .then(data=>{
      if(data.categories){
        setCategories(data.categories);
      }
    })
    .catch(error=>{
      console.error("error fetchig categories",error)
    })
  },[])


function fetchRecipes(query)
{
  if(!query) return;
  setStatus("loading");
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`) 
  .then((res)=>res.json())
  .then((data)=>{
    if(data.meals)
    {
      setAllRecipes(data.meals);
      setStatus("success");
      setError(null);
    }
    else{
      setAllRecipes([]);
      setStatus("no results");
    }
  })

  .catch((error)=>{
    setError(error.message||"Error occured");
    setStatus("error");
  })
}


  function handleCategorySelect(category)
  {
    setSelectedCuisine(null);
    setSelectedCategory(category);
    setShowCategories(false);
    fetchRecipesByFilter("c",category);

  }

  function handleCuisineSelect(cuisine)
  {
    setSelectedCategory(null);
    setSelectedCuisine(cuisine);
    setShowCuisines(false);
    fetchRecipesByFilter("a",cuisine);
  }

   const handleSearchClick = ()=>{
    fetchRecipes(searchTerm.trim());
  }



  function fetchRecipesByFilter(filterType,filterValue)
  {
    setStatus("loading");
    const url=`https://www.themealdb.com/api/json/v1/1/filter.php?${filterType}=${filterValue}`
    fetch(url)
    .then((res)=>res.json())
    .then(data=>{
      if(data.meals)
      {
        setAllRecipes(data.meals);
        setStatus("success");
        setError(null);
      }
      else{
        setAllRecipes([]);
        setStatus("no results");
      }

  })
      .catch(error=>{
        setError(error.message || "Error occured");
        setStatus("error");
      }

      )  
  }

  function fetchDetails(mealId) {
  if (detailsMap[mealId]) return;

  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
    .then(res => res.json())
    .then(data => {
      if (data.meals && data.meals.length > 0) {
        setDetailsMap(prev => ({ ...prev, [mealId]: data.meals[0] }));
      }
    })
    .catch(error => {
      console.error("Error fetching recipe details", error);
    });
}

const toggleDetails = (mealId) => {
  if (!detailsMap[mealId]) {
    fetchDetails(mealId);
  }

  setVisibleDetailsIds((prevIds) =>
    prevIds.includes(mealId)
      ? prevIds.filter(id => id !== mealId)
      : [...prevIds, mealId]
  );
};


  return(
    <div className="explorepage">
      <div className="searchbar">
        <input
         type="text"
         placeholder="Recipe Name"
         value={searchTerm}
         onChange={(e)=>setSearchTerm(e.target.value)}
                       
        />
        <button onClick={handleSearchClick}>Search <FontAwesomeIcon icon={faMagnifyingGlass} style={{color:"black"}}/></button>
      </div>

      <div className="mid-buttons">
        <button onClick={()=>{
        setShowCategories(prev=>!prev)
        setShowCuisines(false);
        }}>
       Categories</button>
        <button onClick={()=>{
          setShowCuisines(prev=>!prev)
          setShowCategories(false);
        }}>
        Cuisines</button>
        {showCategories &&
        (
          <ul className="category-list">
            {
              categories.map(cat=>(
                <li
                key={cat.idCategory}
                className="category-item"
                onClick={()=>handleCategorySelect(cat.strCategory)}
                >
                  {cat.strCategory}
                </li>
              ))
            }

          </ul>
        )        
        }

        {showCuisines &&
        (
          <ul className="cuisine-list">
            {cuisines.map(c=>(
              <li
               key={c.strArea}
               className="cuisine-item"
               onClick={()=>handleCuisineSelect(c.strArea)}
              >
                {c.strArea}
              </li>
              
            ))}
          </ul>
        )
        }      
      </div>

      <div className="recipe-list">

        {status === "loading" && <p>Loading recipes...</p>}
        {status === "error" && <p>Error: {error}</p>}
        {status === "no results" && <p>No recipes found.</p>}
       {
        status === "success" &&
        allRecipes.slice(0,visibleCount).map((recipe)=>(
        <RecipeCard          
        key={recipe.idMeal}
        id={recipe.idMeal}
        image={recipe.strMealThumb}
        name={recipe.strMeal}
        description={detailsMap[recipe.idMeal]?.strInstructions || ""}
        showDetails={visibleDetailsIds.includes(recipe.idMeal)}
         onViewDetails={() => toggleDetails(recipe.idMeal)}        
        />
        ))
       }
       
      </div>
      {status === "success" && visibleCount < allRecipes.length && (
       <button
       onClick={() => setVisibleCount(prev => prev + 6)}
       className="load-more-btn"
       >
      Load More
      </button>
      )}     

    </div>
  )
}

export default Explore;