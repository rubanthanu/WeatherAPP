import { useState } from 'react'
import Header from './components/Header'
import Search from './components/Search'
import Weather from './components/Weather'
import Error from './components/Error'

import { useWeather } from './hooks/useWeather'



function App() {
   const[city, setCity] = useState('');

   const {data, error, weathericon, loading, fetchWeather} = useWeather();


  return (
    
      <div className="card" >
        <Header />
        <Search city={city} setCity={setCity} fetchWeather={fetchWeather} />
         {loading && <p>Loading...</p>}
        {error && <Error />}
         
         {data && !error && (
  <Weather weathericon={weathericon} city={city} data={data} />
)}
      </div>
   
  )
}

export default App
