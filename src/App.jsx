import React, { useEffect, useState } from "react";
import { pixabayContext } from "./context/context";
import Image from "./Components/Image";
import Navbar from "./Components/Navbar";

const App = () => {
  const [imageData, setImageData] = useState([]);
  const [query, setQuery] = useState("london")
  useEffect(() => {
     
    const fetchDatafromAPI = async() => {
        const api = await fetch(`https://pixabay.com/api/?key=51832140-8edf8955730498d84fa50b1ad&q=${query}&image_type=photo&pretty=true&per_page=100`);
        const data = await api.json();
        setImageData(data.hits);
    }

    fetchDatafromAPI();

  }, [query])

  const fetchDataBasedOnCategory = async(cat) => {
        const api = await fetch(`https://pixabay.com/api/?key=51832140-8edf8955730498d84fa50b1ad&category=${cat}&image_type=photo&pretty=true&per_page=100`);
        const data = await api.json();
        setImageData(data.hits);
    }
  
  return (
    <pixabayContext.Provider value={{imageData , fetchDataBasedOnCategory , setQuery}}>
       <div>
           <Navbar/>
           <Image/>

       </div>
    </pixabayContext.Provider>
  );
};

export default App;
