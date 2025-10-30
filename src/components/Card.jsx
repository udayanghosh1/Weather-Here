import React from "react";
import { useWeather } from "../context/Weather";
const Card=()=>{
    const weather=useWeather();
    return(
        <div className="card-field">
            <div className="first-line">
            <img src={weather?.data?.current?.condition?.icon} alt="no"/>
            <h3>{weather?.data?.current?.temp_c} C</h3>
            </div>
            <div className="sec-line">
            <h3 style={{margin:"30px", fontFamily:"revert-layer", fontSize:"20px", fontWeight:"normal"}}>Humidity: {weather?.data?.current?.humidity} </h3>
            <h3 style={{margin:"30px", fontFamily:"revert-layer", fontSize:"20px", fontWeight:"normal"}}>{weather?.data?.current?.condition?.text}</h3>
            </div>
            <h2>{weather?.data?.location?.name}</h2>
        </div>
    );

};

export default Card;