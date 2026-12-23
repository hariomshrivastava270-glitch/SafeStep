
import { useState, useEffect } from 'react'
import gwaliorSafetyData from './data/gwaliorSafetyData'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet'

// Move map to show available routes
function MapController({ routes }) {
  const map = useMap()

  useEffect(() => {
    if (routes.length > 0) {
      const coordinates = routes.flatMap(route =>
        route.coordinates
      )

      if (coordinates.length > 0) {
        map.fitBounds(coordinates, { padding: [40, 40] })
      }
    }
  }, [routes, map])

  return null
}

// Find coordinates using OpenStreetMap
async function getCoordinates(place) {
  const url =
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(place)}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Location search failed. Try again.')
  }

  const data = await response.json()

  if (data.length === 0) {
    throw new Error(`Location not found: ${place}`)
  }

  return [
    Number(data[0].lat),
    Number(data[0].lon)
  ]
}

// Calculate distance between two GPS coordinates
function getDistance(point1, point2) {
  const earthRadius = 6371000

  const lat1 = point1[0] * Math.PI / 180
  const lat2 = point2[0] * Math.PI / 180

  const differenceLat =
    (point2[0] - point1[0]) * Math.PI / 180

  const differenceLon =
    (point2[1] - point1[1]) * Math.PI / 180

  const a =
    Math.sin(differenceLat / 2) ** 2 +
    Math.cos(lat1) *
    Math.cos(lat2) *
    Math.sin(differenceLon / 2) ** 2

  return earthRadius * 2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// Calculate score for one safety-data location
function calculateLocationScore(location) {
  const lighting = location.streetlightCoverage
  const cctv = location.cctvCoverage

  const publicPlaces =
    Math.min(location.publicPlaces / 12, 1) * 100

  const incidents =
    Math.max(0, 100 - location.incidentReports * 10)

  const community =
    Math.max(0, 100 - location.communityReports * 10)

  return (
    lighting * 0.30 +
    cctv * 0.15 +
    publicPlaces * 0.15 +
    incidents * 0.30 +
    community * 0.10
  )
}

// Estimate the safety score along a route
function calculateRouteSafety(routeCoordinates) {
  const sampleStep = Math.max(
    1,
    Math.ceil(routeCoordinates.length / 40)
  )

  const sampledPoints = routeCoordinates.filter(
    (_, index) =>
      index % sampleStep === 0 ||
      index === routeCoordinates.length - 1
  )

  let totalScore = 0
  let coveredPoints = 0

  sampledPoints.forEach(routePoint => {
    let nearestLocation = null
    let nearestDistance = Infinity

    gwaliorSafetyData.forEach(location => {
      const distance = getDistance(
        routePoint,
        location.coordinates
      )

      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestLocation = location
      }
    })

    // Only use demo data within 2.5 km
    if (nearestLocation && nearestDistance <= 2500) {
      totalScore += calculateLocationScore(nearestLocation)
      coveredPoints++
    }
  })

  const coverage = Math.round(
    (coveredPoints / sampledPoints.length) * 100
  )

  if (coveredPoints === 0) {
    return {
      score: null,
      coverage: 0
    }
  }

  return {
    score: Math.round(totalScore / coveredPoints),
    coverage
  }
}

// Route colors based on estimated score
function getRouteColor(score) {
  if (score === null) return '#808080'
  if (score >= 75) return '#16a34a'
  if (score >= 55) return '#eab308'
  return '#dc2626'
}

// Lower scores appear more faded
function getRouteOpacity(score) {
  if (score === null) return 0.3
  return 0.25 + (score / 100) * 0.65
}

function MapSection() {

  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')

  const [originPosition, setOriginPosition] = useState(null)
  const [destinationPosition, setDestinationPosition] = useState(null)

  const [routes, setRoutes] = useState([])
  const [selectedRouteId, setSelectedRouteId] = useState(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // Get user's current GPS location
  const getCurrentLocation = () => {
    setError('')
    setMessage('')

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setLoading(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates = [
          position.coords.latitude,
          position.coords.longitude
        ]

        setOriginPosition(coordinates)
        setOrigin('My current location')
        setRoutes([])
        setSelectedRouteId(null)

        setMessage('Current location detected successfully.')
        setLoading(false)
      },

      () => {
        setError(
          'Unable to access location. Please allow location permission or enter it manually.'
        )
        setLoading(false)
      },

      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    )
  }

  // Calculate road routes
  const findRoutes = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')
    setRoutes([])
    setSelectedRouteId(null)

    if (!originPosition && !origin.trim()) {
      setError('Please enter your starting location or use GPS.')
      return
    }

    if (!destination.trim()) {
      setError('Please enter your destination.')
      return
    }

    setLoading(true)

    try {
      const startCoordinates = originPosition ||
        await getCoordinates(origin)

      const endCoordinates = await getCoordinates(destination)

      setOriginPosition(startCoordinates)
      setDestinationPosition(endCoordinates)

      const routeURL =
        `https://router.project-osrm.org/route/v1/driving/` +
        `${startCoordinates[1]},${startCoordinates[0]};` +
        `${endCoordinates[1]},${endCoordinates[0]}` +
       `?overview=full&geometries=geojson&alternatives=3`

      const response = await fetch(routeURL)

      if (!response.ok) {
        throw new Error('Route service is unavailable.')
      }

      const data = await response.json()

      if (data.code !== 'Ok' || !data.routes?.length) {
        throw new Error('No road route found for these locations.')
      }

      const formattedRoutes = data.routes.map((route, index) => {
        const coordinates = route.geometry.coordinates.map(
          ([longitude, latitude]) => [latitude, longitude]
        )

        const safety = calculateRouteSafety(coordinates)

        return {
          id: index + 1,
          coordinates,
          distance: route.distance,
          duration: route.duration,
          safetyScore: safety.score,
          coverage: safety.coverage
        }
      })

      setRoutes(formattedRoutes)

      // Automatically select the highest-scoring route
      const scoredRoutes = formattedRoutes.filter(
        route => route.safetyScore !== null
      )

      if (scoredRoutes.length > 0) {
        const bestRoute = [...scoredRoutes].sort(
          (a, b) => b.safetyScore - a.safetyScore
        )[0]

        setSelectedRouteId(bestRoute.id)
      } else {
        setSelectedRouteId(formattedRoutes[0].id)
      }

      setMessage(
        `${formattedRoutes.length} route option(s) found.`
      )

    } catch (err) {
      setError(err.message || 'Something went wrong.')

    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="map-section" id="route">

      <div className="map-heading">
        <p>SAFE JOURNEY STARTS HERE</p>
        <h2>Find Your Safest Route</h2>
        <span>
          Compare estimated safety scores and choose your preferred route.
        </span>
      </div>

      {/* Route Search Form */}
      <form className="map-search" onSubmit={findRoutes}>

        <input
          type="text"
          placeholder="Enter starting location"
          value={origin}
          onChange={(e) => {
            setOrigin(e.target.value)
            setOriginPosition(null)
            setRoutes([])
            setSelectedRouteId(null)
          }}
        />

        <button
          type="button"
          onClick={getCurrentLocation}
          disabled={loading}
        >
          Use GPS
        </button>

        <input
          type="text"
          placeholder="Enter destination"
          value={destination}
          onChange={(e) => {
            setDestination(e.target.value)
            setRoutes([])
            setSelectedRouteId(null)
          }}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Finding...' : 'Find Routes'}
        </button>

      </form>

      {error && (
        <p className="search-error">{error}</p>
      )}

      {message && (
        <p className="route-message">{message}</p>
      )}

      {/* Map */}
      <div className="map-container">

        <MapContainer
          center={[26.2183, 78.1828]}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '450px', width: '100%' }}
        >

          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapController routes={routes} />

          {originPosition && (
            <Marker position={originPosition}>
              <Popup>Starting Location</Popup>
            </Marker>
          )}

          {destinationPosition && (
            <Marker position={destinationPosition}>
              <Popup>Destination</Popup>
            </Marker>
          )}

          {/* Draw selected route on top */}
          {[...routes]
            .sort((a, b) =>
              Number(a.id === selectedRouteId) -
              Number(b.id === selectedRouteId)
            )
            .map(route => {

              const selected = route.id === selectedRouteId

              return (
                <Polyline
                  key={route.id}
                  positions={route.coordinates}
                  eventHandlers={{
                    click: () => setSelectedRouteId(route.id)
                  }}
                  pathOptions={{
                    color: getRouteColor(route.safetyScore),
                    weight: selected ? 9 : 6,
                    opacity: selected
                      ? Math.min(1, getRouteOpacity(route.safetyScore) + 0.15)
                      : getRouteOpacity(route.safetyScore)
                  }}
                >
                  <Popup>
                    <strong>Route {route.id}</strong>
                    <br />
                    Safety score: {
                      route.safetyScore === null
                        ? 'Insufficient data'
                        : `${route.safetyScore}/100`
                    }
                    <br />
                    Distance: {(route.distance / 1000).toFixed(2)} km
                    <br />
                    <button
                      onClick={() => setSelectedRouteId(route.id)}
                    >
                      Select this route
                    </button>
                  </Popup>
                </Polyline>
              )
            })}

        </MapContainer>

      </div>

      {/* Route Comparison */}
      {routes.length > 0 && (
        <div className="route-results">

          <h3>Compare Available Routes</h3>

          <p>
            Compare the estimated scores and select the route
            you prefer.
          </p>

          {routes.map(route => {

            const selected = route.id === selectedRouteId
            const color = getRouteColor(route.safetyScore)

            return (
              <div
                className="route-card"
                key={route.id}
                onClick={() => setSelectedRouteId(route.id)}
                style={{
                  border: selected
                    ? `2px solid ${color}`
                    : '1px solid #ddd',
                  borderLeft: `7px solid ${color}`,
                  padding: '16px',
                  margin: '12px 0',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  background: selected
                    ? 'rgba(22, 163, 74, 0.06)'
                    : 'transparent',
                  transition: '0.2s'
                }}
              >

                <h4>
                  Route {route.id}
                  {selected && (
                    <span style={{
                      marginLeft: '10px',
                      color: color
                    }}>
                      ✓ Selected
                    </span>
                  )}
                </h4>

                <p>
                  Distance: {(route.distance / 1000).toFixed(2)} km
                </p>

                <p>
                  Estimated time: {Math.round(route.duration / 60)} minutes
                </p>

                <p>
                  Estimated safety score:{' '}
                  <strong style={{ color }}>
                    {route.safetyScore === null
                      ? 'Insufficient data'
                      : `${route.safetyScore}/100`}
                  </strong>
                </p>

                <p>
                  Demo data coverage: {route.coverage}%
                </p>

                {route.coverage < 40 && (
                  <p style={{ color: '#b45309' }}>
                    Limited nearby demo data. Score may not represent
                    the entire route.
                  </p>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedRouteId(route.id)
                  }}
                  style={{
                    padding: '9px 18px',
                    border: 'none',
                    borderRadius: '6px',
                    background: selected ? color : '#333',
                    color: 'white',
                    cursor: 'pointer'
                  }}
                >
                  {selected ? 'Selected Route' : 'Choose This Route'}
                </button>

              </div>
            )
          })}

          <div style={{ marginTop: '18px' }}>
            <h4>Route Color Guide</h4>

            <p style={{ color: '#16a34a' }}>
              🟢 Green — Higher estimated score
            </p>

            <p style={{ color: '#ca8a04' }}>
              🟡 Yellow — Medium estimated score
            </p>

            <p style={{ color: '#dc2626' }}>
              🔴 Red — Lower estimated score
            </p>
          </div>

          {selectedRouteId !== null && (
            <p style={{ fontWeight: 'bold', marginTop: '15px' }}>
              Your selected route: Route {selectedRouteId}
            </p>
          )}

          <p style={{ fontSize: '13px', color: '#777' }}>
            Safety scores use simulated location data and are
            experimental estimates, not verified safety ratings.
            A higher score does not guarantee a safer journey.
          </p>

        </div>
      )}

      <p className="map-note">
        Maps: OpenStreetMap | Location search: Nominatim |
        Road routing: OSRM
      </p>

    </section>
  )
}

export default MapSection
