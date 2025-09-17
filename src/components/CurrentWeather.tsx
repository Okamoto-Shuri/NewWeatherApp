// src/app/components/CurrentWeather.tsx
'use client'
import React from 'react'

type Props = {
    temperature: number
    windspeed: number
    weathercode?: number
    weatherText: string
}

export default function CurrentWeather({ temperature, windspeed, weatherText }: Props) {
    return (
        <div className="p-4 border rounded-xl shadow-sm bg-white">
        <h3 className="text-lg font-semibold mb-2">現在の天気</h3>
        <p>🌡️ 気温: {temperature}°C</p>
        <p>💨 風速: {windspeed} m/s</p>
        <p>⛅ 状況: {weatherText}</p>
        </div>
    )
}
