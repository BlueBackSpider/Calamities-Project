import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import { loadImage, type LoadedMap } from './LoadImage';
import L, { LatLng } from 'leaflet';
import { ImageOverlay, MapContainer, useMap, Marker, useMapEvents } from 'react-leaflet';
import './index.css';
import 'leaflet/dist/leaflet.css';

interface MarkerData {
  id: string;
  position: LatLng;
}

function FitToImage({ width, height }: { width: number; height: number }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds([
      [0, 0],
      [height, width],
    ]);
  }, [map, width, height]);
  return null;
}

function LocationMarkers({
  markers,
  placing,
  onPlace,
}: {
  markers: MarkerData[];
  placing: boolean;
  onPlace: (position: LatLng) => void;
}) {
  useMapEvents({
    click(e) {
      if (placing) onPlace(e.latlng);
    },
  });

  return (
    <>
      {markers.map((m) => (
        <Marker key={m.id} position={m.position} />
      ))}
    </>
  );
}

export default function App() {

  // State: values React remembers between renders. Changing one re-renders.
  const [map, setMap] = useState<LoadedMap | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [placing, setPlacing] = useState(false);
 
  async function handleFile(file: File) {
    try {
      const loaded = await loadImage(file);
      // Release the previous image's temporary URL so it doesn't leak memory.
      if (map) URL.revokeObjectURL(map.url);
      setMap(loaded);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load that image.');
    }
  }

  function addMarker(position: LatLng) {
  setMarkers((prevMarkers) => [...prevMarkers, { id: crypto.randomUUID(), position }]);
  setPlacing(false); // Stop placing after adding a marker
}

  return (
    <div className="app">
      <Sidebar mapName={map?.name ?? null} error={error} onFile={handleFile} placing={placing} onTogglePlacing={() => setPlacing((p) => !p)}/>
      
      <main className={placing ? 'map-area placing' : 'map-area'}>
        {map ? (
          <MapContainer
            key={map.url} // forces a full re-render when the image changes
            crs={L.CRS.Simple} // treat the map as a flat plane, not the globe
            center={[map.height / 2, map.width / 2]}
            zoom={0}
            minZoom={-5} // negative zoom = zoomed out below 1 image pixel per screen pixel
            maxZoom={3}
            zoomSnap={0.25} // allows in-between zoom levels, so fitBounds fits snugly
            attributionControl={false}
            style={{ height: '100%', width: '100%', backgroundColor: '#1a1a1a' }}
            >
            <ImageOverlay
                url={map.url}
                bounds={[
                  [0, 0],
                  [map.height, map.width],
                ]}
              />
              <FitToImage width={map.width} height={map.height} />
              <LocationMarkers markers={markers} placing={placing} onPlace={addMarker} />
          </MapContainer>
        ) : (
          <div className="empty">Choose a map image in the sidebar to get started.</div>
        )}
      </main>
    </div>
  );
}