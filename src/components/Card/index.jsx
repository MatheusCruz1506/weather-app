import { Infos } from "../Infos";
import axios from "axios";
import { useState } from "react";
import { Day } from "../Day";
import SearchInput from "../SearchInput";

export function Card() {
  const [clearInput, setClearInput] = useState("");
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setClearInput("");
    if (!city) return;
    setLoading(true);

    try {
      // 1. busca a localização
      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search`,
        {
          params: { name: city, count: 1, language: "pt", format: "json" },
        }
      );

      if (!geoRes.data.results || geoRes.data.results.length === 0) {
        setClearInput("");
        alert("Cidade não encontrada");
        return;
      }

      const { latitude, longitude, name, admin1, country } =
        geoRes.data.results[0];

      // 2. Busca Clima Atual e Previsão em uma única chamada
      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast`,
        {
          params: {
            latitude,
            longitude,
            current:
              "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation",
            daily: "weather_code,temperature_2m_max,temperature_2m_min",
            timezone: "auto",
            forecast_days: 7,
          },
        }
      );

      const { current, daily } = weatherRes.data;

      // Mapeamento de Weather Code (WMO) para ícones (Open-Meteo usa códigos numéricos)
      const getWeatherIcon = (code) => {
        if (code === 0) return "01d"; // Céu limpo
        if (code <= 3) return "02d"; // Parcialmente nublado
        if (code <= 48) return "50d"; // Nevoeiro
        if (code <= 67) return "10d"; // Chuva
        if (code <= 77) return "13d"; // Neve
        if (code <= 82) return "09d"; // Pancadas de chuva
        if (code <= 99) return "11d"; // Trovoadas
        return "03d";
      };

      // Mapeamento de códigos para descrição em português
      const getDescription = (code) => {
        const descriptions = {
          0: "Céu limpo",
          1: "Principalmente limpo",
          2: "Parcialmente nublado",
          3: "Nublado",
          45: "Nevoeiro",
          48: "Rime de nevoeiro",
          51: "Drizzle leve",
          61: "Chuva leve",
          63: "Chuva moderada",
          80: "Pancadas de chuva leves",
          95: "Trovoada",
        };
        return descriptions[code] || "Clima variado";
      };

      // Organizando a previsão para o componente Day (ignorando o primeiro dia que é hoje)
      const forecast = [];
      for (let i = 1; i < daily.time.length; i++) {
        forecast.push({
          date: daily.time[i],
          max: daily.temperature_2m_max[i],
          min: daily.temperature_2m_min[i],
          icon: getWeatherIcon(daily.weather_code[i]),
        });
      }

      setWeatherData({
        country,
        name,
        state: admin1,
        temp: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        rain: current.precipitation || 0,
        description: getDescription(current.weather_code),
        icon: getWeatherIcon(current.weather_code),
        temp_max: Math.round(daily.temperature_2m_max[0]),
        temp_min: Math.round(daily.temperature_2m_min[0]),
        forecast: forecast,
      });
    } catch (error) {
      console.error("Erro na busca de dados:", error);
      alert("Erro ao buscar dados. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-md:w-[90%] bg-black/50 rounded-3xl p-8 flex flex-col gap-8 text-white items-center mx-auto">
      <SearchInput
        value={clearInput}
        onClick={handleSearch}
        onChange={(e) => {
          setClearInput(e.target.value);
          setCity(e.target.value);
        }}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />

      <div className="flex flex-col gap-8 w-full">
        {!weatherData && !loading && (
          <p className="text-2xl font-semibold text-center">
            Pesquise uma localização
          </p>
        )}

        {loading && <p className="text-center animate-pulse">Carregando...</p>}

        {weatherData && !loading && (
          <>
            <Infos
              pais={weatherData.country}
              data={new Date().toLocaleDateString("pt-BR")}
              cidade={weatherData.name}
              estado={weatherData.state}
              temperatura={weatherData.temp}
              vento={`${weatherData.wind.toFixed(1)} km/h`}
              chuva={`${weatherData.rain.toFixed(1)} mm`}
              umidade={weatherData.humidity}
              descricaoTempo={weatherData.description}
              max={weatherData.temp_max}
              min={weatherData.temp_min}
              icon={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
            />

            <div className="flex gap-6 overflow-x-auto">
              {weatherData.forecast.map((day, index) => (
                <Day
                  key={index}
                  diaDaSemana={new Date(
                    day.date + "T00:00:00"
                  ).toLocaleDateString("pt-BR", { weekday: "short" })}
                  min={Math.round(day.min)}
                  max={Math.round(day.max)}
                  icon={`https://openweathermap.org/img/wn/${day.icon}.png`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
