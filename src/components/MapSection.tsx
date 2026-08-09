import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapProps {
  dams: any[];
}

export default function Map({ dams }: MapProps) {
  return (
    <MapContainer
      center={[34.8, 72.5]}
      zoom={7}
      style={{ height: "600px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {dams.map((dam, index) => (
        <Marker
          key={index}
          position={[
            Number(dam.Latitude),
            Number(dam.Longitude),
          ]}
        >
          <Popup>
            <h3>{dam["Name of Small Dam"]}</h3>
            <p><b>District:</b> {dam.District}</p>
            <p><b>Status:</b> {dam["Status (Completed/Ongoing)"]}</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}