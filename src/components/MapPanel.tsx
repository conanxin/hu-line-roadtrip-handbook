import { useEffect, useRef, useState } from 'react'
import * as L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { RouteMode, Stop } from '../data/itinerary'
import { getStopStayDays, phaseGroups } from '../data/itinerary'
import { fallbackImage, images } from '../data/images'
import { getRouteLatLngs } from '../utils/geo'
import { PhaseFilter } from './PhaseFilter'

type MapPanelProps = {
  stops: Stop[]
  mode: RouteMode
  selectedPhase: string
  markerFilterEnabled: boolean
  activeStopId: string | null
  highlightedStopIds: string[]
  onPhaseChange: (phase: string) => void
  onMarkerFilterChange: (enabled: boolean) => void
  onFocusStop: (stopId: string) => void
}

export function MapPanel({
  stops,
  mode,
  selectedPhase,
  markerFilterEnabled,
  activeStopId,
  highlightedStopIds,
  onPhaseChange,
  onMarkerFilterChange,
  onFocusStop,
}: MapPanelProps) {
  const mapElementRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const lineLayerRef = useRef<L.LayerGroup | null>(null)
  const markerLayerRef = useRef<L.LayerGroup | null>(null)
  const markerRefs = useRef<Record<string, L.Marker>>({})
  const hasFitInitialBounds = useRef(false)
  const [lineMode, setLineMode] = useState<'all' | 'huLine' | 'route'>('all')

  useEffect(() => {
    if (!mapElementRef.current || mapRef.current) {
      return
    }

    const map = L.map(mapElementRef.current, {
      center: [36, 112],
      zoom: 4,
      zoomControl: true,
      attributionControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)

    L.control.scale({ metric: true, imperial: false }).addTo(map)
    lineLayerRef.current = L.layerGroup().addTo(map)
    markerLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const lineLayer = lineLayerRef.current
    const markerLayer = markerLayerRef.current
    if (!map || !lineLayer || !markerLayer) {
      return
    }

    lineLayer.clearLayers()
    markerLayer.clearLayers()
    markerRefs.current = {}

    const routeLatLngs = getRouteLatLngs(stops)
    const huLine: [number, number][] = [
      [50.245, 127.528],
      [25.02, 98.49],
    ]
    const showHuLine = lineMode === 'all' || lineMode === 'huLine'
    const showRouteLine = lineMode === 'all' || lineMode === 'route'

    if (showHuLine) {
      L.polyline(huLine, {
        color: '#d05f22',
        weight: 4,
        opacity: 0.95,
        dashArray: '10 10',
        lineCap: 'round',
      }).addTo(lineLayer)
      addEndpointLabel(lineLayer, [50.245, 127.528], '黑河')
      addEndpointLabel(lineLayer, [25.02, 98.49], '腾冲')
      addSideLabel(lineLayer, [42.8, 103.2], '西北人口稀疏侧', 'sparse')
      addSideLabel(lineLayer, [31.5, 113.4], '东南人口稠密侧', 'dense')
    }

    if (showRouteLine) {
      L.polyline(routeLatLngs, {
        color: '#0b6b57',
        weight: 4,
        opacity: 0.9,
      }).addTo(lineLayer)
      addPhaseNumbers(lineLayer, stops)
    }

    const markerStops =
      markerFilterEnabled && selectedPhase !== 'all'
        ? stops.filter((stop) => stop.phaseGroup === selectedPhase)
        : stops

    markerStops.forEach((stop) => {
      const phaseIndex = Math.max(
        0,
        phaseGroups.findIndex((phase) => phase.id === stop.phaseGroup),
      )
      const highlighted = highlightedStopIds.includes(stop.id)
      const icon = L.divIcon({
        className: [
          'map-marker',
          `phase-${phaseIndex}`,
          stop.optionalDetour ? 'optional' : '',
          highlighted ? 'highlighted' : '',
        ]
          .filter(Boolean)
          .join(' '),
        html: `<span>${escapeHtml(stop.city.slice(0, 2))}</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      })
      const marker = L.marker([stop.lat, stop.lng], { icon })
      marker.bindPopup(makePopupHtml(stop, mode), {
        maxWidth: 300,
        className: 'stop-popup',
      })
      marker.on('click', () => onFocusStop(stop.id))
      marker.on('popupopen', (event) => {
        const popupElement = event.popup.getElement()
        const button = popupElement?.querySelector<HTMLButtonElement>('[data-stop-id]')
        button?.addEventListener('click', () => onFocusStop(stop.id), { once: true })
      })
      marker.addTo(markerLayer)
      markerRefs.current[stop.id] = marker
    })

    if (!hasFitInitialBounds.current && routeLatLngs.length > 0) {
      map.fitBounds(L.latLngBounds(routeLatLngs), { padding: [28, 28] })
      hasFitInitialBounds.current = true
    }
  }, [highlightedStopIds, lineMode, markerFilterEnabled, mode, onFocusStop, selectedPhase, stops])

  useEffect(() => {
    if (!activeStopId || !mapRef.current) {
      return
    }

    const marker = markerRefs.current[activeStopId]
    const stop = stops.find((item) => item.id === activeStopId)
    if (!stop) {
      return
    }

    mapRef.current.flyTo([stop.lat, stop.lng], Math.max(mapRef.current.getZoom(), 7), {
      duration: 0.75,
    })
    marker?.openPopup()
  }, [activeStopId, stops])

  const resetView = () => {
    const map = mapRef.current
    if (!map || stops.length === 0) {
      return
    }
    map.fitBounds(L.latLngBounds(getRouteLatLngs(stops)), { padding: [28, 28] })
  }

  return (
    <section id="map" className="map-section">
      <div className="map-shell">
        <div className="map-sticky">
          <div className="map-toolbar no-print">
            <button type="button" className="button compact" onClick={resetView}>
              重置视角
            </button>
            <span>路线为示意走廊，实际道路以导航为准</span>
          </div>
          <div className="map-line-toggle no-print" aria-label="地图线路显示">
            <button
              type="button"
              className={lineMode === 'all' ? 'button compact active' : 'button compact'}
              aria-pressed={lineMode === 'all'}
              onClick={() => setLineMode('all')}
            >
              全部显示
            </button>
            <button
              type="button"
              className={lineMode === 'huLine' ? 'button compact active' : 'button compact'}
              aria-pressed={lineMode === 'huLine'}
              onClick={() => setLineMode('huLine')}
            >
              只看胡焕庸线
            </button>
            <button
              type="button"
              className={lineMode === 'route' ? 'button compact active' : 'button compact'}
              aria-pressed={lineMode === 'route'}
              onClick={() => setLineMode('route')}
            >
              只看自驾线
            </button>
          </div>
          <div ref={mapElementRef} className="map-canvas" aria-label="胡焕庸线自驾地图" />
          <div className="map-legend">
            <span>
              <i className="legend-line dashed" /> 胡焕庸线
            </span>
            <span>
              <i className="legend-line solid" /> 自驾主线
            </span>
            <span>
              <i className="legend-dot required" /> 必停城市
            </span>
            <span>
              <i className="legend-dot optional" /> 可选绕行
            </span>
            <span>
              <i className="legend-dot phase-sample" /> 阶段色 marker
            </span>
            <span>
              <i className="legend-zone dense" /> 东南人口稠密侧
            </span>
            <span>
              <i className="legend-zone sparse" /> 西北人口稀疏侧
            </span>
          </div>
        </div>
        <aside className="map-side no-print">
          <PhaseFilter
            selectedPhase={selectedPhase}
            onChange={onPhaseChange}
            markerFilterEnabled={markerFilterEnabled}
            onMarkerFilterChange={onMarkerFilterChange}
          />
          <div className="phase-list">
            {phaseGroups.map((phase) => (
              <button
                type="button"
                key={phase.id}
                className={selectedPhase === phase.id ? 'phase-chip active' : 'phase-chip'}
                onClick={() => onPhaseChange(selectedPhase === phase.id ? 'all' : phase.id)}
              >
                <strong>{phase.title}</strong>
                <span>{phase.description}</span>
              </button>
            ))}
          </div>
          <p className="route-disclaimer">
            本路线为研究旅行走廊示意，不是道路级导航路线；实际驾驶请以实时导航、天气、交通管制和道路施工信息为准。
          </p>
        </aside>
      </div>
    </section>
  )
}

function addEndpointLabel(layer: L.LayerGroup, latLng: [number, number], text: string) {
  L.marker(latLng, {
    interactive: false,
    icon: L.divIcon({
      className: 'endpoint-label',
      html: `<span>${escapeHtml(text)}</span>`,
      iconSize: [72, 28],
      iconAnchor: [36, 34],
    }),
  }).addTo(layer)
}

function addPhaseNumbers(layer: L.LayerGroup, stops: Stop[]) {
  phaseGroups.forEach((phase, index) => {
    const stop = stops.find((item) => item.phaseGroup === phase.id)
    if (!stop) {
      return
    }

    L.marker([stop.lat, stop.lng], {
      interactive: false,
      icon: L.divIcon({
        className: `phase-number phase-${index}`,
        html: `<span>${index + 1}</span>`,
        iconSize: [24, 24],
        iconAnchor: [-10, 30],
      }),
    }).addTo(layer)
  })
}

function addSideLabel(
  layer: L.LayerGroup,
  latLng: [number, number],
  text: string,
  tone: 'dense' | 'sparse',
) {
  L.marker(latLng, {
    interactive: false,
    icon: L.divIcon({
      className: `side-label ${tone}`,
      html: `<span>${escapeHtml(text)}</span>`,
      iconSize: [140, 28],
      iconAnchor: [70, 14],
    }),
  }).addTo(layer)
}

function makePopupHtml(stop: Stop, mode: RouteMode): string {
  const image = images[stop.imageId]
  const imgSrc = image?.src ?? fallbackImage
  const caption = image?.caption ?? '路线图片'
  return `
    <article class="popup-card">
      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(stop.city)}" onerror="this.onerror=null;this.src='${fallbackImage}';" />
      <div>
        <p>${escapeHtml(stop.phaseGroup)}</p>
        <h3>${escapeHtml(stop.city)}</h3>
        <strong>${getStopStayDays(stop, mode)} 天停留建议</strong>
        <span>${escapeHtml(stop.observe.slice(0, 3).join(' / '))}</span>
        <small>${escapeHtml(caption)}</small>
        <button type="button" data-stop-id="${escapeHtml(stop.id)}">查看详情</button>
      </div>
    </article>
  `
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}
