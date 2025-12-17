import React from "react";
function Card({title,message}){
    return(
        <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "12px",
      width: "250px",
      backgroundColor: "#f9f9f9"
    }}> 
            <h1>{title}</h1>
            <p>{message}</p>
        </div>
    )
}
export default Card;