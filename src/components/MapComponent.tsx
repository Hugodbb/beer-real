import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import type { Bar } from '../types';
import { NavLink } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useState } from 'react';
import { fetchBarsNearby } from '../services/osm';
import { Locate } from 'lucide-react';

// Fix for default marker icon in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to handle map centering and events
const LocationMarker = ({ setBars }: { setBars: (bars: Bar[]) => void }) => {
    const map = useMap();
    const [position, setPosition] = useState<[number, number] | null>(null);

    useEffect(() => {
        map.locate().on("locationfound", function (e) {
            setPosition([e.latlng.lat, e.latlng.lng]);
            map.flyTo(e.latlng, 14);

            // Fetch bars around this location
            fetchBarsNearby(e.latlng.lat, e.latlng.lng).then(bars => {
                if (bars.length > 0) setBars(bars);
            });
        });
    }, [map, setBars]);

    return position === null ? null : (
        <Marker position={position} icon={new L.Icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        })}>
            <Popup>You are here</Popup>
        </Marker>
    );
}

interface MapComponentProps {
    bars: Bar[]; // Not used initially, we fetch internal state
}

export const MapComponent = ({ bars: initialBars }: MapComponentProps) => {
    // Default center (Paris) - will be overridden by geolocation
    const defaultCenter: [number, number] = [48.8566, 2.3522];
    const [bars, setBars] = useState<Bar[]>(initialBars);

    return (
        <div className="relative h-full w-full">
            <MapContainer
                center={defaultCenter}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <LocationMarker setBars={setBars} />

                {bars.map((bar) => (
                    <Marker key={bar.id} position={bar.coordinates}>
                        <Popup>
                            <div className="text-black">
                                <h3 className="font-bold text-lg">{bar.name}</h3>
                                <p className="text-sm text-gray-600 mb-2">{bar.address}</p>
                                <div className="flex gap-2">
                                    <span className="text-xs font-mono bg-orange-100 text-orange-800 px-1 rounded">{bar.beersAvailable.length} beers</span>
                                </div>
                                <NavLink to={`/bar/${bar.id}`} className="mt-2 block w-full text-center bg-[#ff8c00] text-white py-1 px-3 rounded text-sm hover:bg-orange-600">
                                    View Menu
                                </NavLink>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            <div className="absolute top-4 right-4 z-[400] bg-[#1f2226] p-2 rounded-full shadow-lg border border-[#2a2e33]">
                <Locate className="text-[#ff8c00]" />
            </div>
        </div>
    );
};
