const apiKey = "eac0fc33fad45f9cc14b1a6b1090f76e";

function getWeather() {
  const city = document.getElementById("city").value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => response.json())

    .then((data) => {
      if (data.cod != 200) {
        alert("City Not Found");

        return;
      }

      document.getElementById("cityName").innerHTML = data.name;
      document.getElementById("temp").innerHTML = data.main.temp;
      document.getElementById("weather").innerHTML = data.weather[0].description;
      document.getElementById("humidity").innerHTML = data.main.humidity;
      document.getElementById("wind").innerHTML = data.wind.speed;
      document.getElementById("pressure").innerHTML = data.main.pressure;
    })

    .catch((error) => {
      console.log(error);
    });
}
