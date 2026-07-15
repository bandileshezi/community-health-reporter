import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap
} from "react-leaflet";

import { useEffect, useState } from "react";
import { getReports, createReport } from "../services/authService";
import L from "leaflet";
import "leaflet.heat";

/* =========================
   CLICK MARKER COMPONENT
========================= */
function LocationMarker({ onSelectLocation }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelectLocation(e.latlng);
    },
  });

  return position ? (
    <Marker position={position}>
      <Popup>New Report Location</Popup>
    </Marker>
  ) : null;
}

/* =========================
   HEATMAP LAYER (HOTSPOTS)
========================= */
function HeatLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!map || points.length === 0) return;

    const layer = L.heatLayer(points, {
      radius: 25,
      blur: 15,
      maxZoom: 10,
    }).addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map, points]);

  return null;
}

/* =========================
   MAIN MAP VIEW
========================= */
export default function MapView() {
  const [reports, setReports] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    const data = await getReports();
    setReports(data);
  }

  async function submitReport() {
    if (!selectedLocation) return;

    await createReport({
      title,
      description,
      location: "Map Location",
      latitude: selectedLocation.lat,
      longitude: selectedLocation.lng,
    });

    alert("Report submitted!");

    setTitle("");
    setDescription("");
    setSelectedLocation(null);

    loadReports();
  }

  /* =========================
     HOTSPOT DATA
  ========================= */
  const heatData = reports
    .filter(r => r.latitude && r.longitude)
    .map(r => [r.latitude, r.longitude, 0.8]);

  return (
    <div className="map-page">

      <MapContainer
        center={[-28.7807, 32.0401]}
        zoom={11}
        style={{ height: "70vh", width: "100%" }}
      >

        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🔥 HOTSPOT LAYER */}
        <HeatLayer points={heatData} />

        {/* 📍 REPORT MARKERS */}
        {reports.map((report) =>
          report.latitude && report.longitude ? (
            <Marker
              key={report.id}
              position={[report.latitude, report.longitude]}
            >
              <Popup>
                <b>{report.title}</b>
                <br />
                {report.description}
                <br />
                {report.status}
              </Popup>
            </Marker>
          ) : null
        )}

        {/* 📌 CLICK TO SELECT LOCATION */}
        <LocationMarker onSelectLocation={setSelectedLocation} />

      </MapContainer>

      {/* FORM */}
      {selectedLocation && (
        <div className="report-form">

          <h2>Create Report</h2>

          <p>Latitude: {selectedLocation.lat.toFixed(6)}</p>
          <p>Longitude: {selectedLocation.lng.toFixed(6)}</p>

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="btn" onClick={submitReport}>
            Submit Report
          </button>
        </div>
      )}

    </div>
  );
}