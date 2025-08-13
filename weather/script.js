const city = document.getElementById("city");
const submit = document.querySelector("#submit");
const weather = document.getElementById("weather");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const error = document.getElementById("error");

const apiKey = "842983d67d9c4363b4e92422251108";

submit.addEventListener("click", (e) => {
  const cityName = city.value;
  fetch(
    `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}&aqi=no`
  )
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then((data) => {
      console.log(data);
      temperature.textContent = data.current.temp_c;
      condition.textContent = data.current.condition.text;
      humidity.textContent = data.current.humidity;
    })
    .catch((error) => {
      error.textContent = "Error fetching weather data";
    });
});
