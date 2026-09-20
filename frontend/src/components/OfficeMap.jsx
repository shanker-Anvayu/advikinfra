const officeLocation = { lat: 17.4379, lng: 78.4513 }

const mapEmbedUrl = `https://www.google.com/maps?q=${officeLocation.lat},${officeLocation.lng}&z=16&output=embed`

export default function OfficeMap() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 sm:h-[360px]">
      <iframe
        title="Adhvik Infra Projects office location on Google Maps"
        src={mapEmbedUrl}
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
