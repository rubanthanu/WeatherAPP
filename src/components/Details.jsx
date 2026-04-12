import React from 'react'
import humidityIcon from '../assets/images/humidity.png';
import windIcon from '../assets/images/wind.png';

const Details = ({ data }) => {
    
  return (
    <div className="details">
                <div className="col">
                    <img src={humidityIcon}  alt="Humidity"/>
                    <div>
                        <p className="humidity">{data.main.humidity+ "%"}</p>
                        <p>Humidity</p>
                    </div>
                </div>

                <div className="col">
                    <img src={windIcon} alt="Wind"/>
                    <div>
                        <p className    ="wind">20 kmp</p>
                        <p>Wind</p>
                    </div>
                </div>
            </div>
  )
}

export default Details