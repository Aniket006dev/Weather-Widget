import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './searchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    const APIUrl="https://api.openweathermap.org/data/2.5/weather"
    const APIKey="242880ef1289897a3f16ffaca6efb5cb";
    let [city, setCity]=useState("");
    let [error, seterror]=useState(false);
    const getWeather = async () => {
            try {
            let response = await fetch(`${APIUrl}?q=${city}&appid=${APIKey}&units=metric`);
            let jsonRes = await response.json();
            // console.log(jsonRes);
            let result = {
                city: city,
                temp: jsonRes.main.temp,
                temp_max: jsonRes.main.temp_max,
                temp_min: jsonRes.main.temp_min,
                pressure: jsonRes.main.pressure,
                humidity: jsonRes.main.humidity,
                feelsLike: jsonRes.main.feels_like,
                weatherDesc: jsonRes.weather[0].description,
            }

            console.log(result);
            return result;
        }catch(error){
            throw error;
        }
        }

    let handleInput=(event)=>{
        setCity(event.target.value);
    }

    let handleForm= async(event)=>{
        try{
            event.preventDefault();
            setCity("");
            let newInfo=await getWeather();
            updateInfo(newInfo);
            seterror(false);

        }
        catch(err){
            seterror(true);
            console.log("No api result found for the search!!")
        }
    }

    return (
        <div className='searchbox'>
        <form action="/" onSubmit={handleForm}>
        <TextField id="outlined-basic" label="Search City" variant="outlined" onChange={handleInput} value={city} required />
        <br /> <br />
        <Button type='submit' variant="contained" color='primary'>Search</Button>
        </form>
        {error && <p style={{color:"red"}}>No result found !!</p>}
        </div>
    )
};