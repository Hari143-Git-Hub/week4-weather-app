/**
 * Weather Service Module
 * Handles all API calls related to weather data
 */

const WeatherService = {

    // Fetch Current Weather
    async getCurrentWeather(city, unit = CONFIG.DEFAULT_UNIT) {

        const url =
        `${CONFIG.BASE_URL}/weather?q=${city}&appid=${CONFIG.API_KEY}&units=${unit}`;

        try {

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch weather data");
            }

            const data = await response.json();

            return data;

        } catch (error) {

            console.error("Weather API Error:", error);
            throw error;

        }

    },


    // Fetch 5-Day Forecast
    async getForecast(city, unit = CONFIG.DEFAULT_UNIT) {

        const url =
        `${CONFIG.BASE_URL}/forecast?q=${city}&appid=${CONFIG.API_KEY}&units=${unit}`;

        try {

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch forecast data");
            }

            const data = await response.json();

            return data;

        } catch (error) {

            console.error("Forecast API Error:", error);
            throw error;

        }

    }

};