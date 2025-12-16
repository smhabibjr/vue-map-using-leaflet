import "leaflet/dist/leaflet.css";
import * as L from 'leaflet';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import "leaflet.markercluster";
import icon from './assets/icon.png';
import markerShadow from './assets/marker-shadow.png';
import { useEffect, useRef } from 'react';
import { addressPoints } from "./assets/markerDemo";

const createIcon = (iconUrl, shadowUrl) => {
  return L.icon({
    iconUrl: iconUrl,
    iconSize: [30, 30],
    iconAnchor: [22, 94],
    popupAnchor: [-3, -76],
    shadowUrl: shadowUrl,
    shadowSize: [60, 30],
    shadowAnchor: [22, 94],
  });
};

const initializeMap = (mapContainer, mapInstanceRef, myIcon) => {
  const map = L.map(mapContainer, {
    zoomControl: true,
    zoom: 1,
    zoomAnimation: false,
    fadeAnimation: true,
    markerZoomAnimation: true,
  }).setView([23.8041, 90.4152], 6);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  L.marker([24.3746, 88.6004], { icon: myIcon }).addTo(map);
  L.marker([22.3752, 91.8349], { icon: myIcon }).addTo(map);

  const markers = L.markerClusterGroup();

  addressPoints.forEach((element, index) => {
    const marker = L.marker([element.latitude, element.longitude], { icon: myIcon })
      .bindPopup(`<strong> Hello Bangladesh! </strong> <br> I am a popup number ${index}`);
    markers.addLayer(marker);
  });

  map.addLayer(markers);
  mapInstanceRef.current = map;
};

function LeafletMap() {
  const mapRef = useRef(null); // To reference the map container
  const mapInstanceRef = useRef(null); // To hold the map instance persistently
  const myIcon = createIcon(icon, markerShadow);

  useEffect(() => {
    if (!mapInstanceRef.current) {
      initializeMap(mapRef.current, mapInstanceRef, myIcon);
    }
  }, [myIcon]);

  return (
    <>
      <h3>An interactive React map using <a target="_blank" href="https://leafletjs.com">Leaflet.js</a></h3>
      <div id="map" ref={mapRef} style={{ height: '90vh' }}></div>
    </>
  );
}

export default LeafletMap;
