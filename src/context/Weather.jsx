import React from "react";
import { createContext, useContext, useState } from "react";
import { currLoc, weatherApi } from "../api";
export const weatContext=createContext(null);

export const useWeather=()=>{
    const weather=useContext(weatContext);
    return weather;
}

export const WeatContextpro=(props)=>{
    const [data, setData]=useState(null);
    const [search, setSearch]=useState("");
    
    const featchdata=async()=>{
        const response=await weatherApi(search);
        setData(response);
    }

    const fetchcurrLoc=()=>{
        navigator.geolocation.getCurrentPosition((position)=>{
            currLoc(position.coords.latitude,position.coords.longitude)
            .then((data)=>setData(data));
        })
    }
    return <weatContext.Provider value={{search,setSearch,data,featchdata,fetchcurrLoc}}>
        {props.children}
    </weatContext.Provider>
}