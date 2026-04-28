import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents,
} from "react-leaflet";
import { useState } from "react";
import type { LeafletMouseEvent } from "leaflet";
interface MapPickerProps {
    onSelectLocation: (lat: number, lon: number) => void;
}

const MapPicker: React.FC<MapPickerProps> = ({ onSelectLocation }) => {
    const [position, setPosition] = useState<[number, number] | null>(null);

    const MapClickHandler = () => {
        useMapEvents({
            click(e: LeafletMouseEvent) {
                const { lat, lng } = e.latlng;
                setPosition([lat, lng]);
                onSelectLocation(lat, lng); // نرسل الإحداثيات للـ App
            },
        });
        return null;
    };

    return (
        <MapContainer
            center={[34.8, 36.7]}
            zoom={6}
            style={{ height: "400px", width: "100%" }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
            />
            <MapClickHandler />
            {position && (
                <Marker position={position}>
                    <Popup>
                        Selected Location: <br /> Lat: {position[0].toFixed(2)},
                        Lon: {position[1].toFixed(2)}
                    </Popup>
                </Marker>
            )}
        </MapContainer>
    );
};

export default MapPicker;
