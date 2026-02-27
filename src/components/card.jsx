import React from "react";

const Card = (props) => {
  return (
    <div className="card">
      <img src={props.poster}></img>
      <h1>{props.title}</h1>
      <p>{props.genre}</p>
      <p>{props.language}</p>
      <h3>
        {props.year} • {props.rating} • {props.duration}
      </h3>
      <button>Watch Now</button>
    </div>
  );
};

export default Card;
