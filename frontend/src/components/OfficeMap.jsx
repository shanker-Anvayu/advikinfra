import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'

const officeLocation = [17.4379, 78.4513]

const officeIcon = L.divIcon({
  className: 'advik-office-marker',
  html: '<span></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

export default function OfficeMap() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 sm:h-[360px]">
      <MapContainer
        center={officeLocation}
        zoom={14}
        zoomControl
        scrollWheelZoom={false}
        dragging
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={officeLocation} icon={officeIcon}>
          <Popup>
            <div className="space-y-1 text-sm text-slate-700">
              <div className="font-bold text-navy">Adhvik Infra Projects</div>
              <div>Meridian Plaza, Ameerpet</div>
              <div>Hyderabad - 500016, Telangana, India</div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
