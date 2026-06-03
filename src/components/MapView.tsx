import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet-draw';
import 'leaflet/dist/leaflet.css';

const MapView = () => {
    const mapRef = useRef(null);
    const [map, setMap] = useState(null);
    const [drawnPolygons, setDrawnPolygons] = useState([]);
    const [outlineColor, setOutlineColor] = useState('#ff0000');

    useEffect(() => {
        const initialMap = L.map(mapRef.current).setView([51.505, -0.09], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
        }).addTo(initialMap);

        const drawnItems = new L.FeatureGroup();
        initialMap.addLayer(drawnItems);

        const drawControl = new L.Control.Draw({
            edit: {
                featureGroup: drawnItems,
            },
            draw: {
                polygon: {
                    shapeOptions: {
                        color: outlineColor,
                    },
                },
            },
        });
        initialMap.addControl(drawControl);

        initialMap.on(L.Draw.Event.CREATED, (event) => {
            const layer = event.layer;
            drawnItems.addLayer(layer);
            setDrawnPolygons((prev) => [...prev, layer.getLatLngs()]);
        });

        setMap(initialMap);

        return () => {
            initialMap.remove();
        };
    }, [outlineColor]);

    const handleColorChange = (event) => {
        setOutlineColor(event.target.value);
        if (map) {
            map.eachLayer((layer) => {
                if (layer instanceof L.Polygon) {
                    layer.setStyle({ color: event.target.value });
                }
            });
        }
    };

    const savePolygonCoordinates = () => {
        const coordinates = drawnPolygons.map((polygon) =>
            polygon.map((latlng) => [latlng.lat, latlng.lng])
        );
        const blob = new Blob([JSON.stringify(coordinates)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'polygons.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <div ref={mapRef} style={{ height: '500px', width: '100%' }} />
            <input type="color" value={outlineColor} onChange={handleColorChange} />
            <button onClick={savePolygonCoordinates}>Save Polygons</button>
        </div>
    );
};

export default MapView;