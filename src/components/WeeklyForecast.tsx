// src/app/components/WeeklyForecast.tsx
'use client'

import React from 'react'
import { toWeatherText } from '@/utils/weather'

type Props = {
    dates: string[]
    maxTemps: number[]
    minTemps: number[]
    weathercodes: number[]
}

export default function WeeklyForecast({ dates, maxTemps, minTemps, weathercodes }: Props) {
    return (
        <div className="p-4 border rounded-xl shadow-sm bg-white mt-4">
        <h3 className="text-lg font-semibold mb-2">週間予報</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dates.map((d, i) => (
            <div key={d} className="p-3 border rounded-lg text-center">
                <div className="text-sm">{new Date(d).toLocaleDateString()}</div>
                <div>{toWeatherText(weathercodes[i])}</div>
                <div className="text-red-500">⬆️ {maxTemps[i]}°C</div>
                <div className="text-blue-500">⬇️ {minTemps[i]}°C</div>
            </div>
            ))}
        </div>
        </div>
    )
}
