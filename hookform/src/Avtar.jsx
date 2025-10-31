import React from "react";

const Avtar = ({ avtars ,handleDelete}) => {
  return (
    <div id="avtars">
      {avtars.map((obj) => (
        <p key={obj.id}>
          <span>{obj.avtar}</span>
         <span onClick={() => handleDelete(obj.id)}>&times;</span>
        </p>
      ))}
    </div>
  );
};

export default Avtar;
