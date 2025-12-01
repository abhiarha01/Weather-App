import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({updateInfo}){
let [city,setcity]=useState("");
let [error,seterror]=useState(false);

    const API_URL="http://api.openweathermap.org/data/2.5/weather";
    const API_KEY= "651b72d65ab27280b46fa399c0e8b951";
let getWeatherInfo= async()=>{
try{

     let response =await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
     let jsonResponse= await response.json();

     let result= {
        city:city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelslike: jsonResponse.main.feels_like,
        weather : jsonResponse.weather[0].description,
     };
     console.log(result);
     return result;
   
}catch(err){
  throw err;
    }

 }; 

    let handleChange=(evt) =>{
    setcity(evt.target.value);
    };

    let handleSubmit= async (evt)=>{
        try{
       evt.preventDefault();
        console.log(city);
        setcity("");
        let newInfo=await getWeatherInfo();
        updateInfo(newInfo);
        }catch(err){
            seterror(true);
        }
       
    };

    
    return(
        <div className='searchbox'>
            
            <form onSubmit={handleSubmit}>
                  <TextField id="city" 
                  label="City Name"
                   variant="outlined" 
                   required value={city}
                   onChange={handleChange}
                   />
                  <br></br>
                  <br></br>
                  <Button variant="contained" type='submit'>Search</Button>
                  <br></br>
                  <br></br>
                  {error && <p style={{color:"red"}}> "No such place Exists in the API"</p>}
            </form>
          
             
        </div>
    );
}