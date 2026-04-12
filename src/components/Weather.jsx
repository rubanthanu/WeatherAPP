import React from 'react'
import Details from './Details'
import rainIcon from '../assets/images/rain.png';

const Weather = ({  weathericon ,  city, data }) => {
  return (
      <div className="weather">
            <img src={weathericon} className="weather-icon" alt=""/>
            <h1 className="temp">{Math.round(data.main.temp - 273.15)}°C</h1>
            <h2 className="city">{city}</h2>
          
          <Details data={data} />

      </div>
  )
}

export default Weather