// src/app/components/HourlyChart.tsx
'use client'
import React from 'react'
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'

type Props = {
    times: string[]
    temperatures: number[]
}

export default function HourlyChart({ times, temperatures }: Props) {
    const data = times.slice(0, 24).map((t, i) => ({
        time: new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        temp: temperatures[i],
    }))

    return (
        <div className="p-4 border rounded-xl shadow-sm bg-white mt-4">
        <h3 className="text-lg font-semibold mb-2">時間ごとの気温</h3>
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis unit="°C" />
            <Tooltip />
            <Line type="monotone" dataKey="temp" stroke="#ff7300" strokeWidth={2} />
            </LineChart>
        </ResponsiveContainer>
        </div>
    )
}
