import React from "react";
import { useWeather } from "../context/Weather";
const Input=()=>{
    const weather=useWeather();
    console.log(weather);
     return(
            <input className="input-field" 
            placeholder="Search Here"
            value={weather.search}
            onChange={(e)=>weather.setSearch(e.target.value)}
            />
     );

};
export default Input;