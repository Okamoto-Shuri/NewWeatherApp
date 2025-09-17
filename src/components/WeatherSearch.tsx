// src/app/components/WeatherSearch.tsx
"use client"

import React, { useState } from "react"
import WeatherCard from "./WeatherCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type GeocodeResult = {
  id: number
  name: string
  latitude: number
  longitude: number
  country_code?: string
  timezone?: string
}

export default function WeatherSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<GeocodeResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<GeocodeResult | null>(null)

  async function search() {
    if (!query) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`)
      if (!res.ok) throw new Error("geocoding failed")
      const data = await res.json()
      setResults(data.results || [])
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : "検索に失敗しました"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-4">
      <div className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") search()
          }}
          placeholder="都市名を入力（例: Tokyo）"
        />
        <Button onClick={search}>検索</Button>
      </div>

      {loading && <p className="mt-2 text-sm text-gray-500">検索中…</p>}
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

      <ul className="mt-4 space-y-2">
        {results.map((r) => (
          <li key={r.id}>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => setSelected(r)}
            >
              {r.name} {r.country_code ? `(${r.country_code})` : ""} — {r.latitude.toFixed(2)},{r.longitude.toFixed(2)}
            </Button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className="mt-4">
          <h3 className="mb-2 font-semibold">選択: {selected.name}</h3>
          <WeatherCard latitude={selected.latitude} longitude={selected.longitude} timezone={selected.timezone} />
        </div>
      )}
    </div>
  )
}
