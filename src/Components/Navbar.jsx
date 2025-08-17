import React, { useContext } from "react";
import { pixabayContext } from "../context/context";

const Navbar = () => {
  const { fetchDataBasedOnCategory , setQuery } = useContext(pixabayContext);

  return (
    <>
      <div className="buttonDiv">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={() => fetchDataBasedOnCategory("nature")}
        >
          Nature
        </button>
        <button
          type="button"
          className="btn btn-outline-warning"
          onClick={() => fetchDataBasedOnCategory("science")}
        >
          Science
        </button>
        <button
          type="button"
          className="btn btn-outline-light"
          onClick={() => fetchDataBasedOnCategory("education")}
        >
          Education
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={() => fetchDataBasedOnCategory("travel")}
        >
          Travel
        </button>
        <button
          type="button"
          className="btn btn-outline-info"
          onClick={() => fetchDataBasedOnCategory("transportation")}
        >
          Transportation
        </button>
        <button
          type="button"
          className="btn btn-outline-warning"
          onClick={() => fetchDataBasedOnCategory("food")}
        >
          Food
        </button>
        <button
          type="button"
          className="btn btn-outline-light"
          onClick={() => fetchDataBasedOnCategory("computer")}
        >
          Computer
        </button>
        <button
          type="button"
          className="btn btn-outline-info"
          onClick={() => fetchDataBasedOnCategory("health")}
        >
          Health
        </button>
      </div>

      <div className="searchDiv">
        <input
          type="text"
          className="form-control searchbar"
          onChange = {(e)=>setQuery(e.target.value)}
        ></input>
      </div>
    </>
  );
};

export default Navbar;
