import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface Dam {
  [key: string]: any;
}

interface MapProps {
  dams: Dam[];
}

export default function Map({ dams }: MapProps) {
  return (
    <MapContainer
      center={[34.95, 71.75]}
      zoom={8}
      scrollWheelZoom={true}
      style={{
        height: "650px",
        width: "100%",
        borderRadius: "10px",
      }}
    >
      <LayersControl position="topright">

        {/* OpenStreetMap */}
        <LayersControl.BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>

        {/* ESRI Satellite */}
        <LayersControl.BaseLayer name="ESRI Satellite">
          <TileLayer
            attribution="Tiles © Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>

        {/* Topographic */}
        <LayersControl.BaseLayer name="Topographic">
          <TileLayer
            attribution="Tiles © Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>

      </LayersControl>

      {dams
        .filter((dam) => {
          const lat = Number(dam["Latitude"]);
          const lng = Number(dam["Longitude"]);
          return !isNaN(lat) && !isNaN(lng);
        })
        .map((dam, index) => (
          <Marker
            key={index}
            position={[
              Number(dam["Latitude"]),
              Number(dam["Longitude"]),
            ]}
          >
            <Popup>
              <div style={{ minWidth: "230px" }}>
                <h3>{dam["Name of Small Dam"]}</h3>

                <hr />

                <p>
                  <b>District:</b> {dam["District"]}
                </p>

                <p>
                  <b>Division:</b>{" "}
                  {dam["Irrigation Division Jurisdiction"]}
                </p>

                <p>
                  <b>River:</b>{" "}
                  {dam["Name of River/Tributory"]}
                </p>

                <p>
                  <b>Status:</b>{" "}
                  {dam["Status (Completed/Ongoing)"]}
                </p>

                <p>
                  <b>Type:</b>{" "}
                  {dam["Type of Small Dam(Concrete, Earthen/other)"]}
                </p>

                <p>
                  <b>Length:</b> {dam["Length (ft)"]} ft
                </p>

                <p>
                  <b>Height:</b> {dam["Height(ft)"]} ft
                </p>

                <p>
                  <b>Storage Capacity:</b>{" "}
                  {dam["Storage Capacity (AF)"]} AF
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}