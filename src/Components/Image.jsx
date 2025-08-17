import React, { useContext } from "react";
import { pixabayContext } from "../context/context";

const Image = () => {
  const { imageData } = useContext(pixabayContext);

  return (
    <div className="mainDiv">
      {imageData.map((image) => (
        <div key={image.id}>
          <img src={image.largeImageURL} alt="" className="img"/>
        </div>
      ))}
    </div>
  );
};

export default Image;
