const getWeather = async (city) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY`
    );
    const json = await response.json();
    return json;
  } catch (err) {
    console.log(err);
  }
};

const city = document.getElementById("city").value;
const btn = document.getElementById("btn");
const weather = document.getElementById("weather");

btn.addEventListener("click", async () => {
  const city = document.getElementById("city").value;
  const weather = await getWeather(city);
  weather.innerHTML = JSON.stringify(weather);
});
