import { useEffect, useMemo, useState } from 'react'
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'

const WIDTH = 900
const HEIGHT = 450
const MOBILE_VIEW = '440 115 250 115' // zoomed to India + the Gulf so labels stay readable
const ACTIVE_IDS = new Set(['356', '682']) // India & Saudi Arabia (Bahrain is too small at this scale)

const locations = [
  { name: 'India', coords: [78.9, 22.5], dx: 13, dy: -12, anchor: 'start' },
  { name: 'Saudi Arabia', coords: [45, 24], dx: -13, dy: 23, anchor: 'end' },
  { name: 'Bahrain', coords: [50.55, 26.07], dx: 14, dy: -14, anchor: 'start' },
]

export default function WorldMap() {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)')
    const update = () => setCompact(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const { countries, graticule, pins } = useMemo(() => {
    const projection = geoNaturalEarth1().scale(150).translate([WIDTH / 2, 230])
    const path = geoPath(projection)
    const features = feature(world, world.objects.countries).features

    return {
      graticule: path(geoGraticule10()),
      countries: features
        .map((f) => ({ id: f.id, d: path(f), active: ACTIVE_IDS.has(String(f.id)) }))
        .filter((c) => c.d),
      pins: locations.map((loc) => ({ ...loc, point: projection(loc.coords) })),
    }
  }, [])

  return (
    <div className="map-block">
      <div className="map-head">
        <span className="eyebrow">WHERE WE WORK</span>
        <h3>Projects across the map</h3>
        <p>India · Bahrain · Saudi Arabia</p>
      </div>

      <div className="map-frame">
        <svg
          viewBox={compact ? MOBILE_VIEW : `0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="World map highlighting India, Bahrain and Saudi Arabia"
        >
          <path className="map-graticule" d={graticule} />
          <g>
            {countries.map((country, i) => (
              <path
                key={country.id ?? i}
                d={country.d}
                className={country.active ? 'map-country active' : 'map-country'}
              />
            ))}
          </g>
          {pins.map((pin) => {
            const [x, y] = pin.point
            return (
              <g key={pin.name}>
                <circle className="map-pulse" cx={x} cy={y} r="6" />
                <circle className="map-dot" cx={x} cy={y} r="5" />
                <text x={x + pin.dx} y={y + pin.dy} textAnchor={pin.anchor} className="map-label">
                  {pin.name}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
