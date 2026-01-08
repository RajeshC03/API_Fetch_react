import { useEffect, useState } from "react";
import axios from "axios";

import "./FetchMovie.css"


function FetchMovie() {

  let [movies, setMovies] = useState([]);

  let [loading,setloading] = useState(true)



  let getMovies = async () => {
    try {

      let moviesList = await axios.get("https://www.omdbapi.com/?s=avengers&apikey=afc2b2");

      setMovies(moviesList.data.Search); // array of movies

      setloading(false)

    } 
    
    catch (err) {
      
        console.log(err);
    }
  };



  useEffect(() => {

    setTimeout(()=>{

        getMovies();

    },3000)

  }, []);



  
  return (

    <div className="images-block">

      {loading && <span class="loader"></span>}
  
      {movies.map((movie) => (

    
        <div className="image-card">

          <img key={movie.imdbID} src={movie.Poster} alt={movie.Title} width="200" height="300"/>

          <p>{movie.Title} {movie.Year}</p>

        </div>
    
      ))}
    
    </div>
  );
}

export default FetchMovie;
