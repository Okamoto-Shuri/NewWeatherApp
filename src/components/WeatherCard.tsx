// src/app/components/WeatherCard.tsx
// src/app/components/WeatherCard.tsx
'use client'
import React, { useEffect, useState } from 'react'
import CurrentWeather from './CurrentWeather'
import HourlyChart from './HourlyChart'
import WeeklyForecast from './WeeklyForecast'
import { toWeatherText } from '@/utils/weather'
import type { WeatherResponse } from '@/types/weather'

type Props = { latitude: number; longitude: number; timezone?: string }

export default function WeatherCard({ latitude, longitude, timezone }: Props) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<WeatherResponse | null>(null)  // ✅ anyを削除

  useEffect(() => {
    setLoading(true)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min,weathercode` +
      `&current_weather=true&timezone=${encodeURIComponent(timezone || 'auto')}`
    fetch(url)
      .then(res => res.json())
      .then((json: WeatherResponse) => setData(json))   // ✅ 型推論
      .catch((e: unknown) => {
        if (e instanceof Error) setError(e.message)
        else setError('不明なエラー')
      })
      .finally(() => setLoading(false))
  }, [latitude, longitude, timezone])

  if (loading) return <p>天気取得中…</p>
  if (error) return <p className="text-red-500">エラー: {error}</p>
  if (!data) return <p>データなし</p>

  return (
    <div className="space-y-4">
      <CurrentWeather
        temperature={data.current_weather.temperature}
        windspeed={data.current_weather.windspeed}
        weatherText={toWeatherText(data.current_weather.weathercode)}
      />
      <HourlyChart
        times={data.hourly.time}
        temperatures={data.hourly.temperature_2m}
      />
      <WeeklyForecast
        dates={data.daily.time}
        maxTemps={data.daily.temperature_2m_max}
        minTemps={data.daily.temperature_2m_min}
        weathercodes={data.daily.weathercode}
      />
    </div>
  )
}