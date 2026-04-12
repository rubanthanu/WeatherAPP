import cloudicon from '../assets/images/clouds.png';
import clearicon from '../assets/images/clear.png';
import rainicon from '../assets/images/rain.png';
import drizzleicon from '../assets/images/drizzle.png';
import misticon from '../assets/images/mist.png';

export const getWeatherIcon = (condition) => {
  const iconMap = {
    Clouds: cloudicon,
    Clear: clearicon,
    Rain: rainicon,
    Drizzle: drizzleicon,
    Mist: misticon
  };

  return iconMap[condition] || clearicon;
};