// src/utils/weather.ts
export function toWeatherText(code?: number): string {
    const map: Record<number, string> = {
        0: "☀️ 晴れ",
        1: "🌤️ 晴れ時々曇り",
        2: "⛅ 曇り",
        3: "☁️ 曇天",
        45: "🌫️ 霧",
        48: "🌫️ 濃霧",
        51: "🌦️ 小雨",
        61: "🌧️ 雨",
        71: "❄️ 雪",
        80: "🌧️ にわか雨",
        95: "⛈️ 雷雨",
    }
    return map[code ?? -1] ?? "❓ 不明"
}