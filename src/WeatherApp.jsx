import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";


export default function WeatherApp(){

    const [WeatherInfo,setWeatherInfo]= useState({
        city:"kolar",
        feelslike: 26.06,
        temp:25.05,
        tempMin: 24.99,
        tempMax:24.99,
        humidity:47,
        weather:"cloudy",

    });

    let updateInfo=(newInfo)=>{
      setWeatherInfo(newInfo);
    }

    return(
        <div style={{textAlign:"center"}}>
            <h2> Weather App </h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={WeatherInfo}/>
            
        </div>
    );
}