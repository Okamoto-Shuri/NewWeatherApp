// src/types/weather.ts

export type CurrentWeather = {
    temperature: number
    windspeed: number
    weathercode: number
    time: string
}

export type HourlyWeather = {
    time: string[]
    temperature_2m: number[]
}

export type DailyWeather = {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    weathercode: number[]
}

export type WeatherResponse = {
    current_weather: CurrentWeather
    hourly: HourlyWeather
    daily: DailyWeather
}
