const API_KEY = "5dce7401294749de557d85ddfee63adc";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    document.getElementById("error").innerText = "Please enter a city!";
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    const data = await res.json();

    if (res.status !== 200) {
      document.getElementById("error").innerText = data.message;
      return;
    }

    document.getElementById("error").innerText = "";
    document.getElementById("weatherResult").style.display = "block";

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("desc").innerText = data.weather[0].main;
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";

    const icon = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${icon}@2x.png`;

    changeBackground(data.weather[0].main, data.sys.sunset);

  } catch (error) {
    document.getElementById("error").innerText = "Something went wrong!";
  }
}

function changeBackground(weather, sunset) {
  const body = document.body;
  body.className = "";
  const currentTime = new Date().getTime() / 1000;
  if (currentTime > sunset) {
    body.classList.add("night");
  } else if (weather.includes("Rain")) {
    body.classList.add("rainy");
  } else if (weather.includes("Clear")) {
    body.classList.add("sunny");
  } else {
    body.classList.add("default-bg");
  }
}