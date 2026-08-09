import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ===============================
// Marker Icons
// ===============================

const completedIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const ongoingIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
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
      center={[34.55, 71.55]}
      zoom={7}
      scrollWheelZoom={true}
      style={{
        height: "650px",
        width: "100%",
        borderRadius: "10px",
      }}
    >
      <LayersControl position="topright">

        <LayersControl.BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="Satellite">
          <TileLayer
            attribution="© Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="Topographic">
          <TileLayer
            attribution="© Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>

      </LayersControl>

      {dams
        .filter((dam) => {
          const lat = Number(dam["Latitude"]);
          const lng = Number(dam["Longitude"]);
          return !isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0;
        })
        .map((dam, index) => (

          <Marker
            key={index}
            position={[
              Number(dam["Latitude"]),
              Number(dam["Longitude"]),
            ]}
            icon={
              dam["Status (Completed/Ongoing)"] === "Completed"
                ? completedIcon
                : ongoingIcon
            }
          >

            <Popup maxWidth={320}>

              <div style={{ minWidth: "270px" }}>

                <h3
                  style={{
                    margin: "0 0 10px 0",
                    color: "#0d47a1",
                    textAlign: "center",
                  }}
                >
                  {dam["Short Name"] || dam["Name of Small Dam"]}
                </h3>

                {/* Photo */}

                {dam["Photo"] ? (
                  <img
                    src={`/damphotos/${dam["Photo"]}`}
                    alt={dam["Short Name"]}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/300x180?text=No+Photo";
                    }}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "180px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#f3f3f3",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  >
                    No Photo Available
                  </div>
                )}

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "14px",
                  }}
                >
                  <tbody>

                    <tr>
                      <td><b>District</b></td>
                      <td>{dam["District"]}</td>
                    </tr>

                    <tr>
                      <td><b>Division</b></td>
                      <td>{dam["Irrigation Division Jurisdiction"]}</td>
                    </tr>

                    <tr>
                      <td><b>River</b></td>
                      <td>{dam["Name of River/Tributory"]}</td>
                    </tr>

                    <tr>
                      <td><b>Status</b></td>
                      <td>{dam["Status (Completed/Ongoing)"]}</td>
                    </tr>

                    <tr>
                      <td><b>Type</b></td>
                      <td>{dam["Type of Small Dam (Concrete/Earthen)"]}</td>
                    </tr>

                    <tr>
                      <td><b>Length</b></td>
                      <td>{dam["Length (ft)"]} ft</td>
                    </tr>

                    <tr>
                      <td><b>Height</b></td>
                      <td>{dam["Height(ft)"]} ft</td>
                    </tr>

                    <tr>
                      <td><b>Storage</b></td>
                      <td>{dam["Storage Capacity (AF)"]} AF</td>
                    </tr>

                    <tr>
                      <td><b>CCA</b></td>
                      <td>{dam["CCA (Acres)"]} Acres</td>
                    </tr>

                    <tr>
                      <td><b>Catchment</b></td>
                      <td>{dam["Catchment Area (Sq. km)"]} km²</td>
                    </tr>

                  </tbody>
                </table>

              </div>

            </Popup>

          </Marker>

        ))}

    </MapContainer>
  );
}