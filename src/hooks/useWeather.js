import { useState } from "react";
import { getWeatherIcon } from "../utils/weatherIcons";

const apiKey = "15f83ba59c6792fb953b832593e7012f";

export const useWeather = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [weathericon, setWeatherIcon] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    if (!city.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
      );

      if (!response.ok) {
        setError(true);
        setData(null);
        return;
      }

      const result = await response.json();

      setData(result);
      console.log(result);
      setError(false);

      setWeatherIcon(getWeatherIcon(result.weather[0].main));

    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    error,
    weathericon,
    loading,
    fetchWeather
  };
};