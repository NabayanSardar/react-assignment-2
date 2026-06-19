import { useState } from "react";
import { Thermometer, Droplets, Gauge, Sun, Sunset, Globe, ArrowUp, ArrowDown } from "lucide-react";
import type { WeatherData } from "../types/interface/weather.interface";
import WeatherCard from "../components/WeatherCard";

const API_KEY = "f9748b03b5134d1cb31789d0aa30d169";

const WeatherApp = () => {
  const [city, setCity] = useState<string>("");
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async (): Promise<void> => {
    if (!city) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const result: WeatherData = await res.json();
      setData(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Weather App
      </h1>

      <div className="flex flex-col items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setCity(e.target.value)
          }
          className="w-80 px-4 py-2 border rounded-lg"
        />
        <button
          onClick={fetchWeather}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {data && (
        <>
          <h2 className="text-2xl font-semibold text-center mb-6">
            Today Weather
          </h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

            <WeatherCard
              title="Description"
              value={data.weather[0].description}
              icon={
                <img
                  className="mx-auto w-16"
                  src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                  alt="weather icon"
                />
              }
            />
            <WeatherCard title="Temperature" value={`${data.main.temp} °C`} icon={<Thermometer size={32} />} />
            <WeatherCard title="Max Temp" value={`${data.main.temp_max} °C`} icon={<ArrowUp size={32} />} />
            <WeatherCard title="Min Temp" value={`${data.main.temp_min} °C`} icon={<ArrowDown size={32} />} />
            <WeatherCard title="Humidity" value={`${data.main.humidity} %`} icon={<Droplets size={32} />} />
            <WeatherCard title="Pressure" value={`${data.main.pressure} hPa`} icon={<Gauge size={32} />} />
            <WeatherCard title="Country" value={data.sys.country} icon={<Globe size={32} />} />
            <WeatherCard title="Sunrise" value={new Date(data.sys.sunrise * 1000).toLocaleTimeString()} icon={<Sun size={32} />} />
            <WeatherCard title="Sunset" value={new Date(data.sys.sunset * 1000).toLocaleTimeString()} icon={<Sunset size={32} />} />

          </div>
        </>
      )}
    </div>
  );
};

export default WeatherApp;