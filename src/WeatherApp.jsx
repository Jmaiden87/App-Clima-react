import "./WeatherApp.css"
import { useState } from "react";

export const WeatherApp = () => {

  

    const [city, setCity] = useState('')
    const [weatherData, setweatherData] = useState(null)
    const [coordenadasData, setcoordenadasData] = useState (null)


    const urlCoordenadas = 'http://api.openweathermap.org/geo/1.0/direct'

    // llamada a la api de geocodificacion
    const fetchCoordenadasData = async () => {
      try{
        const response = await fetch (`${urlCoordenadas}?q=${city}&limit=3&appid=${API_KEY}`)
        const data = response.json()
        setcoordenadasData(data)
      }catch(error){
        console.error('Ha ocurrido un error ', error)
      }
    }


    const urlBase = 'http://api.openweathermap.org/geo/1.0/direct'
    const API_KEY = 'f80842b68090afa9c18fbe7fcf03c794'
    
    const difKelvin = 273.15 // Diferencia para obtener grados celsius debemos restar este numero a los grados kelvin


   const fetchWeatherData = async () => {
        try{
          const response = await fetch (`${urlBase}?q=${city}&limit=3&appid=${API_KEY}`)
          const data = response.json()
          setweatherData(data)
        }catch(error){
          console.error('ha ocurrido un error ', error)
    }
   }
   
   
    const handleCityChange = (event) => {
        setCity(event.target.value)
        
    }


    const handleSumit = (event) =>{
        event.preventDefault()
        fetchCoordenadasData() //llamada a la funcion que obtiene las coordenadas
        fetchWeatherData()
        console.log(coordenadasData)

    }

  return (

    <div className="container">
        <h1>Weather App</h1>
        <form onSubmit={handleSumit}>
            <input 
            type="text" 
            placeholder="Ingresa una ciudad"
            value= {city}
            onChange = {handleCityChange}
            />
            <button type="submit"> Buscar</button>
        </form>

        {weatherData && (

          <div>
            <h2>{weatherData.name}, {weatherData.sys.country}</h2>
            <p>La temperatura actual es {Math.floor(weatherData.main.temp - difKelvin)}ºC</p>
            <p>La condición meteorológica actual: {weatherData.weather[0].description}</p>
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt={weatherData.weather[0].description}
            />
          </div>
       )}

    </div>
  )
}
