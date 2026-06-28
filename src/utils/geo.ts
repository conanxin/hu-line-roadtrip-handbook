import type { Stop } from '../data/itinerary'

export function toLatLng(stop: Pick<Stop, 'lat' | 'lng'>): [number, number] {
  return [stop.lat, stop.lng]
}

export function getRouteLatLngs(stops: Stop[]): [number, number][] {
  return stops.map(toLatLng)
}

export function getRouteBounds(stops: Stop[]): [[number, number], [number, number]] {
  const lats = stops.map((stop) => stop.lat)
  const lngs = stops.map((stop) => stop.lng)
  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)],
  ]
}

export function getEstimatedDistance(stops: Stop[]): number {
  return stops.reduce((sum, stop) => sum + (stop.distanceKm ?? 0), 0)
}

export function makeNavigationKeyword(stops: Stop[], stop: Stop): string {
  const index = stops.findIndex((item) => item.id === stop.id)
  if (index <= 0) {
    return `${stop.city} 自驾 起点`
  }

  return `${stops[index - 1].city} → ${stop.city}`
}
