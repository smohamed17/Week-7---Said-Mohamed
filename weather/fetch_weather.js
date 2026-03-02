let weatherUrl ='https://api.weather.gov/gridpoints/MPX/116,72/forecast'

let weatherTable = document.querySelector('#weather-forecast')
// fetching the weather url to start up the code.
fetch(weatherUrl)
    .then(response => response.json())
    .then(weatherJson => {
        displayWeatherTable(weatherJson)
    })
    .catch(error => {
        console.log(error)
        alert('Sorry, weather could not be found')
    })
// this will begin the process of the functioning the Weather Table.
function displayWeatherTable(weatherJson) {
    let forecastArray = weatherJson.properties.periods // narrowing the console down to your liking.
    console.log(forecastArray)
    forecastArray.forEach(forecastPeriodData => {
        let tableRow = document.createElement('tr')

// this will focus on the period name of the weather forecast.
        console.log(forecastPeriodData) // creating a loop array to hold the data together and it will repeat.
        let periodName = forecastPeriodData.name
        console.log(periodName)

        let periodNameTableData = document.createElement('td')
        periodNameTableData.innerText = periodName

        tableRow.appendChild(periodNameTableData)

        // getting the temperature by creating TD, and add to table row.

        let temperature = forecastPeriodData.temperature
        let temperatureUnit = forecastPeriodData.temperatureUnit
        let temperatureTableData = document.createElement('td')
        temperatureTableData.innerText = temperature + temperatureUnit
        tableRow.appendChild(temperatureTableData)


        // adding weather icon

        let weatherIconSource = forecastPeriodData.icon
        let weatherIconTableData = document.createElement('td')
        let weatherIconImage = document.createElement('img') // this will include the image.
        weatherIconImage.src = weatherIconSource
        weatherIconTableData.appendChild(weatherIconImage)
        tableRow.appendChild(weatherIconImage)

        // adding weather descriptions
        let detailedForecast = forecastPeriodData.detailedForecast
        let detailedForecastTableData = document.createElement('td')
        detailedForecastTableData.innerHTML = detailedForecast
        tableRow.appendChild(detailedForecastTableData)

        // adding the wind description.
        let windSpeedForecast = forecastPeriodData.windSpeed
        let windDirectionForecast = forecastPeriodData.windDirection
        let windCombine = `${windSpeedForecast}, ${windDirectionForecast}`
        let windTableData = document.createElement('td')
        windTableData.innerHTML = windCombine
        tableRow.appendChild(windTableData)

// add table row to the table (w/ all the information attached.)
        weatherTable.appendChild(tableRow)
    })
}