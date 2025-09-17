// src/app/page.tsx
import React from "react"
import WeatherSearch from "../components/WeatherSearch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Page() {
  return (
    <main className="p-8 font-sans">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Open-Meteo 天気サンプル</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">都市名で検索して、現在の天気と時間ごとの気温を表示します。</p>
          <WeatherSearch />
        </CardContent>
      </Card>
    </main>
  )
}

