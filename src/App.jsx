import { useState } from "react";
import axios from "axios";

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [darkMode, setDarkMode] = useState(false);

  async function formCtrl(event) {
    event.preventDefault();

    const inpValue = event.target.children[0].value;

    try {
      const response = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${inpValue}`,

      );

      setWeatherData(response.data);

      document.querySelector("link[rel='icon']").href =
        "https:" + response.data.current.condition.icon;
    } catch (error) {
      alert("Unable to load weather!");
    }
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex justify-center items-center
        bg-linear-to-br from-sky-300 to-blue-500
        dark:from-slate-900 dark:to-blue-950 
        p-4 transition-all">

        {/* Weather Card */}
        <div className="w-full max-w-sm p-6 sm:p-8
          bg-white/30 dark:bg-white/10
          backdrop-blur-xl rounded-3xl
          border border-white/30 shadow-2xl
          text-slate-800 dark:text-white">

          {/* Dark Light Mode */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">
              Weather App
            </h1>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-white/30 p-2 rounded-full
              text-2xl cursor-pointer hover:scale-110 transition"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>

          {/* Search Box */}
          <form onSubmit={formCtrl} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter Your City..."
              required
              className="w-full min-w-0 p-3 rounded-xl
              bg-white/30 border border-white/40
              outline-none font-medium
              placeholder:text-slate-600
              dark:placeholder:text-gray-300
              focus:border-white"
            />

            <button
              className="bg-blue-600 hover:bg-blue-700
              p-3 rounded-xl cursor-pointer transition"
            >
              🔍
            </button>
          </form>

          {/* Weather Information */}
          {weatherData.current && (
            <div className="text-center mt-6">

              <h2 className="text-3xl font-bold">
                {weatherData.location?.name}
              </h2>

              <img
                src={weatherData.current?.condition.icon}
                alt="Weather"
                className="w-28 mx-auto"
              />

              <p className="text-5xl sm:text-6xl font-bold">
                {weatherData.current?.temp_c}°C
              </p>

              <p className="text-xl font-semibold mt-3">
                {weatherData.current?.condition.text}
              </p>

              <p className="mt-2">
                Feels Like {weatherData.current?.feelslike_c}°C
              </p>

              {/* Weather Details */}
              <div className="grid grid-cols-2 gap-3 mt-8">

                <div className="bg-white/20 rounded-2xl p-3">
                  <p className="text-3xl">💧</p>
                  <p className="text-lg font-bold">
                    {weatherData.current?.humidity}%
                  </p>
                  <p className="text-sm">Humidity</p>
                </div>

                <div className="bg-white/20 rounded-2xl p-3">
                  <p className="text-3xl">💨</p>
                  <p className="text-lg font-bold">
                    {weatherData.current?.wind_kph} km/h
                  </p>
                  <p className="text-sm">Wind Speed</p>
                </div>

              </div>
            </div>
          )}
          <p className="text-center text-sm mt-6 text-slate-600 dark:text-gray-300 ">
            Weather App · Made with ❤️ by{" "}
            <span className="font-semibold text-blue-700 dark:text-sky-400">
              Muhammad Shakir
            </span>
          </p>
        </div>

      </div>


    </div>
  );
}

export default App;