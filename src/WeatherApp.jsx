import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp () {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Pune",
        feelsLike: 20.05,
        humidity: 24,
        temp: 21.24,
        tempMax: 21.24,
        tempMin: 21.24,
        weather: "clear sky",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo)
    }

    return (
        <div>
            <h2>Weather App By Nikhil</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}