import { useEffect } from 'react';
import L from 'leaflet';
import { ImageOverlay, MapContainer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // without this the map renders as a broken jumble of tiles/controls

// 1. The image. Put your file in the project's public/ folder and set its
//    real pixel size here (right-click the file > Properties / Get Info).
const IMAGE_URL = '/map.jpg';
const WIDTH = 2000;
const HEIGHT = 1400;

// 2. The bounds. In CRS.Simple a position is [y, x] (Leaflet calls them
//    lat/lng), and y counts UP from the bottom. So the image's bottom-left
//    corner is [0, 0] and its top-right corner is [HEIGHT, WIDTH].
const BOUNDS: L.LatLngBoundsExpression = [
  [0, 0],
  [HEIGHT, WIDTH],
];

// 3. A tiny helper component. Anything that needs the Leaflet map object has
//    to live *inside* <MapContainer> and get it with useMap().
function FitToImage() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(BOUNDS); // zoom and centre so the whole image is visible
  }, [map]);
  return null; // it draws nothing, it only runs the effect
}

export default function App() {
  return (
    <MapContainer
      crs={L.CRS.Simple} // treat the map as a flat plane, not the globe
      center={[HEIGHT / 2, WIDTH / 2]}
      zoom={0}
      minZoom={-5} // negative zoom = zoomed out below 1 image pixel per screen pixel
      maxZoom={3}
      zoomSnap={0.25} // allows in-between zoom levels, so fitBounds fits snugly
      attributionControl={false}
      style={{ height: '100vh', width: '100%' }} // Leaflet needs an explicit height
    >
      <ImageOverlay url={IMAGE_URL} bounds={BOUNDS} />
      <FitToImage />
    </MapContainer>
  );
}