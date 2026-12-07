import type { ChangeEvent } from 'react';
 

interface SidebarProps {
  mapName: string | null;
  error: string | null;
  onFile: (file: File) => void;
  placing: boolean;
  onTogglePlacing: () => void;
}
 
export default function Sidebar({ mapName, error, onFile, placing, onTogglePlacing }: SidebarProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    // Clear the input so picking the same file again still triggers onChange.
    e.target.value = '';
    if (file) onFile(file);
  }

  return (
    <aside className="sidebar">
        <h1>Campaign Map Tracker</h1>

        <section>
            <h2>Map</h2>
            <p>{mapName ?? 'No map loaded.'}</p>
            <input type="file" accept="image/*" onChange={handleChange} />
            {error && <p className="error">{error}</p>}
        </section>

        <section>
            <h2>Markers</h2>
            <button onClick={onTogglePlacing} disabled={mapName === null}>
            {placing ? 'Cancel' : 'Place marker'}
            </button>
        </section>
 
        <section>
            <h2>Timeline</h2>
            <p>No history yet.</p>
        </section>
    </aside>
  );
}