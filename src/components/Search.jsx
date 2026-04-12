import React from 'react'
import searchIcon from '../assets/images/search.png';

const Search = ({ city, setCity, fetchWeather }) => {
  return (
    <div className='search'>
        <label htmlFor="city"></label>
        <input 
          type="text" 
          id="city" 
          value={city} 
          onChange={(e) => setCity(e.target.value)}
           onKeyDown={(e) => {
          if (e.key === "Enter") {
            fetchWeather(city);
          }
        }}
        />
       <button onClick={() => fetchWeather(city)}><img src={searchIcon}  alt="Search"/></button>
    </div>
  )
}

export default Search