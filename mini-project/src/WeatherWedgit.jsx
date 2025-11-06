import { useState } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./searchBox";

export default function WeatherApp(){

    let [weatherInfo,setWeathInfo]=useState({
        city:"Lucknow",
        temp:24.0,
        temp_min: 20,
        temp_max:25.5,
        humidity:45,
        weatherDesc:"Haze",
        pressure:1005,
        feelsLike:24.9,
    });

    let updateInfo=(newInfo)=>{

        setWeathInfo(newInfo);
    }

    return(
        <div>
        <h2 style={{textAlign:"center"}}>Weather Wediget</h2>
        <SearchBox updateInfo={updateInfo}></SearchBox>
        <InfoBox info={weatherInfo}></InfoBox>
        </div>
    )
}