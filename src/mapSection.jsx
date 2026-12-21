
import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

function MapSection() {
  const [destination, setDestination] = useState('')

  return (
    <section className="map-section" id="route">
      <div className="map-heading">
        <p>SAFE JOURNEY STARTS HERE</p>
        <h2>Find Your Safest Route</h2>
        <span>Explore your journey with map assistance.</span>
      </div>

      <div className="map-search">
        <input
          type="text"
          placeholder="Enter your destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <button type="button">Search</button>
      </div>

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

          <Marker position={[26.2183, 78.1828]}>
            <Popup>Gwalior - Demo Location</Popup>
          </Marker>
        </MapContainer>
      </div>
    </section>
  )
}

export default MapSection
