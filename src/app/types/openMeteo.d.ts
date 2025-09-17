// src/app/types/openMeteo.d.ts
declare module 'open-meteo' {
    export interface GeocodeResult {
    id:number
    name:string
    latitude:number
    longitude:number
    country_code?:string
    timezone?:string
    }
}