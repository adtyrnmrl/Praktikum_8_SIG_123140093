import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import api from "../config/api";

function MapView() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/fasilitas/geojson");

        console.log(response.data);

        if (response.data.features) {
          setFeatures(response.data.features);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      
      {/* HEADER */}
      <h1
        style={{
          textAlign: "center",
          background: "#2c3e50",
          color: "white",
          margin: 0,
          padding: "20px",
          fontSize: "40px",
          fontWeight: "bold",
        }}
      >
        WebGIS KALIANDA
      </h1>

      {/* MAP */}
      <MapContainer
        center={[-5.729, 105.653]}
        zoom={13}
        style={{ height: "90vh", width: "100%" }}
      >
        {/* BASEMAP */}
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* MARKER */}
        {features.map((feature, index) => {

          const coordinates =
            feature.geometry.coordinates;

          const lng = coordinates[0];
          const lat = coordinates[1];

          return (
            <CircleMarker
              key={index}
              center={[lat, lng]}
              radius={10}
              pathOptions={{
                fillColor: "red",
                color: "white",
                weight: 2,
                opacity: 1,
                fillOpacity: 1,
              }}
            >
              {/* POPUP */}
              <Popup>
                <div style={{ minWidth: "220px" }}>
                  
                  <h3
                    style={{
                      marginBottom: "10px",
                      color: "#2c3e50",
                    }}
                  >
                    {feature.properties.nama}
                  </h3>

                  <hr />

                  <p>
                    <b>Jenis:</b>{" "}
                    {feature.properties.jenis}
                  </p>

                  <p>
                    <b>Latitude:</b>{" "}
                    {lat.toFixed(6)}
                  </p>

                  <p>
                    <b>Longitude:</b>{" "}
                    {lng.toFixed(6)}
                  </p>

                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default MapView;