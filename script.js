const apiKey = "YOUR_API_KEY";

async function getWeather() {

const city = document.getElementById("city").value.trim();

const weatherDiv = document.getElementById("weather");

if(city===""){
weatherDiv.innerHTML="<p class='error'>Enter a city name.</p>";
return;
}

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

weatherDiv.innerHTML=`

<h2>${data.name}</h2>

<p><strong>Temperature:</strong> ${data.main.temp} °C</p>

<p><strong>Humidity:</strong> ${data.main.humidity}%</p>

<p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

<p><strong>Weather:</strong> ${data.weather[0].description}</p>

`;

}
catch(error){

weatherDiv.innerHTML=`
<p class="error">${error.message}</p>
`;

}

}