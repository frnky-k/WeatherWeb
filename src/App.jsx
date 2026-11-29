import { useEffect, useState } from 'react'
import './App.css'
import {LoaderCircle} from 'lucide-react';

function weatherCategory(weatherData){
  const code= weatherData?.current?.condition?.code
  const night = weatherData?.current?.is_day
  if (!code) return;

  if(night === 0) return "bg-nighttime";
  if([1003, 1006, 1009, 1012, 1015, 1018].includes(code)) return"bg-sunny";
  if([1063, 1066, 1069, 1072, 1114, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246, 1252].includes(code)) return"bg-rainy";
  if([1021, 1024, 1027,1087,1021, 1024, 1027].includes(code)) return"bg-stormy";
  if([1030, 1033, 1036, 1039, 1042, 1045, 1048, 1135, 1147, ].includes(code)) return"bg-mist";
  }

  function cloudCategory(weatherType){
    const code= weatherType?.current?.condition?.code

    if(!code) return"/sunnycloud.png";


    if([1003, 1006, 1009, 1012, 1015, 1018].includes(code)) return"/sunnycloud.png";
    if([1063, 1066, 1069, 1072, 1114, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246, 1252].includes(code)) return"/rain.png";
    if([1021, 1024, 1027,1087,1021, 1024, 1027].includes(code)) return"/storm.png";
    if([1030, 1033, 1036, 1039, 1042, 1045, 1048, 1135, 1147, ].includes(code)) return"smoke.png";
    
    return "/sunnycloud.png"
    

  }


function App() {
  const [weather, setWeather] = useState(null)
  const [cityInput, setCityInput] = useState('')
  const [weatherLog, setWeatherLog] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  
  const imgCloud = cloudCategory(weather)


  async function getWeather(city){
    const api_key = import.meta.env.VITE_WEATHER_API
    const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${api_key}&q=${city}`)
    if(!res.ok){
      return alert("Fetch Data Error, Please try again later")
    }
    const data = await res.json()
    setWeather(data)
  }

  

  useEffect(()=>{
    try{
      setIsLoading(true)
      getWeather('Jakarta')
    }
    catch(error){
      console.log(error)
    }
    finally{
      setIsLoading(false)
    }
    
  },[])

   useEffect(()=>{
    try{
      const weather_lenght = weather.forecast.forecastday[0].hour.length
      const weather_data = [];
      for(let i=0; i<weather_lenght; i++){
        const day_time = weather.forecast.forecastday[0].hour[i].time
        const day_temp = weather.forecast.forecastday[0].hour[i].temp_c
      weather_data.push(
      {
        time:day_time,
        temp:day_temp,
      }
      )
  }
  setWeatherLog(weather_data)
  }
  catch(error){
    console.log(error)
  } 
  },[weather])


  useEffect(()=>{
    const bgClass = weatherCategory(weather)
    if (!bgClass) return;
    document.body.classList.add(bgClass)

    return ()=>{
      document.body.classList.remove(bgClass)
    }
  }, [weather])







  if(!weather){
    return <LoaderCircle className="loading"/>
  }

  function handleSearch(e){
    e.preventDefault();
    if(!cityInput) return;
    getWeather(cityInput);
    const bgClass = weatherCategory(weather)
    if (!bgClass) return;
    document.body.classList.add(bgClass)
    document.body.classList.remove(bgClass)
  }
  
  const dateTime = weather.location.localtime
  const date = dateTime.split(" ")[0]
  const time = dateTime.split(" ")[1]

  
 
  



return (
  <>
  <div className="container">

    <header>
      <div className="top-section">
        <h1>{weather.location.name}</h1>
        <p>{date} | {time}</p>
      </div>
    
    <form onSubmit={handleSearch} className='form'>
      <div className='text-input'>
        <input 
        type="text"
        value={cityInput}
        onChange={(e)=>setCityInput(e.target.value)}
        placeholder='City'  />
        <button type='submit'>Search</button>
      </div>
    </form>
    </header>

   {isLoading?
    (<LoaderCircle className="loading"/>): (weather && (
      <>
        <section className='mid-section'>
          <div className="temp">
            <span className="temp-display">{weather.current.temp_c}°C</span>
            <p className="condition">{weather.current.condition.text}</p>
            
          </div>

          <div className="weather-detail">
            <img src={imgCloud} alt="Cloud" />
          </div>

          <div className="weather-log">
            <table>
              <thead>
              <tr>
                <th>Time</th>
                <th>Temperature</th>
              </tr>
              </thead>
              <tbody>
              {weatherLog.map((i)=>(
                <tr key={i.time}>
                  <td>{i.time.slice(-5)}</td>
                  <td>{i.temp}°C</td>
                </tr>
                ))}
                </tbody>
            </table>  
          </div>
        </section>

        <section></section>


        
      </> 
    ))}
  </div>
  </>
)

 

}



export default App