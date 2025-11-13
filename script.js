
const API_KEY = "904ee654ecdd94f7d9323c9bab41c2e5";
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherDetails = document.getElementById('weather-details');

// सभी HTML एलिमेंट्स को एक्सेस करना
const cityNameEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const windSpeedEl = document.getElementById('wind-speed');
const humidityEl = document.getElementById('humidity');
const errorEl = document.getElementById('error-message');

// 'खोजें' बटन पर क्लिक होने पर फंक्शन
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim(); // इनपुट से शहर का नाम लेना
    if (city) {
        getWeather(city);
    } else {
        errorEl.textContent = 'Please enter the city name. ';
        weatherDetails.style.display = 'none';
    }
});

// मौसम डेटा लाने का मुख्य फंक्शन
function getWeather(city) {
    // OpenWeatherMap Current Weather API URL 
    // units=metric: सेल्सियस (Celsius) में तापमान
    // lang=hiविवरण हिंदी में लाने की कोशिश (अगर उपलब्ध हो)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=hi`;

    // API से डेटा fetch करना
    fetch(url)
        .then(response => {
            // अगर response OK (200) नहीं है, तो एरर throw करें
            if (!response.ok) {
                // response.statusText का उपयोग किया जा सकता है, या एक सामान्य मैसेज
                throw new Error('शहर नहीं मिला। कृपया सही नाम दर्ज करें।');
            }
            return response.json(); // डेटा को JSON फॉर्मेट में बदलना
        })
        .then(data => {
            // पुराने एरर मैसेज को साफ़ करें
            errorEl.textContent = '';

            // डेटा को HTML एलिमेंट्स में भरना
            cityNameEl.textContent = data.name;
            // Math.round से तापमान को पूर्णांक (integer) में बदलना
            temperatureEl.innerHTML = `${Math.round(data.main.temp)}°C`;
            descriptionEl.textContent = `Description: ${data.weather[0].description}`;

            // हवा की गति (मीटर प्रति सेकंड m/s)
            windSpeedEl.textContent = `WIND SPEED: ${data.wind.speed} m/s`;

            humidityEl.textContent = `HUMIDITY: ${data.main.humidity}%`;

            // मौसम जानकारी वाले हिस्से को दिखाना
            weatherDetails.style.display = 'block';
        })
        .catch(error => {
            // API call फेल होने पर एरर दिखाना
            errorEl.textContent = `त्रुटि: ${error.message}`;
            weatherDetails.style.display = 'none';
            console.error('Weather fetching error:', error);
        });
}