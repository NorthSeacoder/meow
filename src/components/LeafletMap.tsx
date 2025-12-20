import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default icon path issues in React/Webpack/Vite environments
const fixLeafletIcon = () => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
};

interface CatLocation {
    id: string;
    name: string;
    lat: number;
    lng: number;
    description: string;
}

interface Props {
    locations?: CatLocation[];
    center?: [number, number];
    zoom?: number;
}

const LeafletMap: React.FC<Props> = ({ 
    locations = [], 
    center = [39.9897, 116.3217], // Default to BUU location 
    zoom = 16 
}) => {
    
    useEffect(() => {
        // Inject Leaflet CSS manually to ensure it loads in all environments
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.7.1/dist/leaflet.css';
        document.head.appendChild(link);

        fixLeafletIcon();

        return () => {
            document.head.removeChild(link);
        }
    }, []);

    return (
        <div style={{ height: '500px', width: '100%', borderRadius: '12px', overflow: 'hidden', zIndex: 0, position: 'relative' }}>
            <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {locations.map(cat => (
                    <Marker key={cat.id} position={[cat.lat, cat.lng]}>
                        <Popup>
                            <div className="font-serif min-w-[150px]">
                                <strong className="text-cinnabar text-lg block mb-1">{cat.name}</strong>
                                <p className="text-stone-600 m-0 text-xs mb-2 leading-relaxed">{cat.description}</p>
                                <a href={`/cats/${cat.id}`} className="text-ink text-xs underline hover:text-cinnabar transition-colors block text-right">
                                    查看档案 →
                                </a>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default LeafletMap;
