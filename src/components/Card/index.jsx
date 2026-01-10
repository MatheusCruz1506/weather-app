import { Infos } from "../Infos";
import axios from "axios";
import { useEffect, useState } from "react";
import { Day } from "../Day";
import SearchInput from "../SearchInput";

export function Card() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (city.length > 2) {
        fetchSuggestions(city);
      } else {
        setSuggestions([]);
      }
    }, 500); // Aguarda 500ms após o usuário parar de digitar

    return () => clearTimeout(delayDebounceFn);
  }, [city]);

  const fetchSuggestions = async (query) => {
    try {
      const res = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search`,
        {
          params: { name: query, count: 5, language: "pt", format: "json" },
        }
      );
      setSuggestions(res.data.results || []);
    } catch (error) {
      console.error("Erro ao buscar sugestões", error);
    }
  };

  const handleSelectCity = (selectedCity) => {
    setSuggestions([]); // Limpa as sugestões
    setCity(""); // limpa o input
    getWeatherData(selectedCity); // Busca o clima diretamente
  };

  // 2. Busca Clima Atual e Previsão em uma única chamada
  const getWeatherData = async (locationData) => {
    setLoading(true);
    try {
      const { latitude, longitude, name, admin1, country } = locationData;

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

      const forecast = daily.time.slice(1).map((time, i) => ({
        date: time,
        max: daily.temperature_2m_max[i + 1],
        min: daily.temperature_2m_min[i + 1],
        icon: getWeatherIcon(daily.weather_code[i + 1]),
      }));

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
      alert("Erro ao buscar clima.");
      console.error("Erro ao buscar clima: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-md:w-[90%] bg-black/50 rounded-3xl p-8 flex flex-col gap-8 text-white items-center mx-auto">
      <div className="relative w-full max-w-md">
        <SearchInput
          onClick={() => suggestions.length > 0 && handleSelectCity(suggestions[0])}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" &&
            suggestions.length > 0 &&
            handleSelectCity(suggestions[0])
          }
        />

        {/* Lista de Autocomplete */}
        {suggestions.length > 0 && (
          <ul className="absolute z-10 w-full bg-zinc-800 rounded-lg mt-2 overflow-hidden shadow-xl border border-white/10">
            {suggestions.map((item) => (
              <li
                key={item.id}
                onClick={() => handleSelectCity(item)}
                className="p-3 hover:bg-zinc-700 cursor-pointer text-sm border-b border-white/5 last:border-none"
              >
                <span className="font-bold">{item.name}</span>, {item.admin1} -{" "}
                {item.country}
              </li>
            ))}
          </ul>
        )}
      </div>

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

            <div className="justify-center flex gap-6 overflow-x-auto">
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
