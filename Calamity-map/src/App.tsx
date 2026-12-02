import { useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import L from 'leaflet';
import { ImageOverlay, MapContainer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const IMAGE_URL = '/map.jpg';
const WIDTH = 2048;
const HEIGHT = 1152;

const BOUNDS: L.LatLngBoundsExpression = [
  [0, 0],
  [HEIGHT, WIDTH],
];


function FitToImage() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(BOUNDS); // zoom and centre so the whole image is visible
  }, [map]);
  return null;
}

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="map-area">
        <MapContainer
          crs={L.CRS.Simple} // treat the map as a flat plane, not the globe
          center={[HEIGHT / 2, WIDTH / 2]}
          zoom={0}
          minZoom={-5} // negative zoom = zoomed out below 1 image pixel per screen pixel
          maxZoom={3}
          zoomSnap={0.25} // allows in-between zoom levels, so fitBounds fits snugly
          attributionControl={false}
          style={{ height: '100vh', width: '100%', backgroundColor: '#1a1a1a' }} // Leaflet needs an explicit height
        >
          <ImageOverlay url={IMAGE_URL} bounds={BOUNDS} />
          <FitToImage />
        </MapContainer>
      </main>
    </div>
  );
}