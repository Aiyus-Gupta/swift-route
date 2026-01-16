import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { DeliveryOrder } from '../types/delivery';
import L from 'leaflet';

// --- Fix for default Leaflet markers in React ---
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;
// ------------------------------------------------

interface Props {
  orders: DeliveryOrder[];
}

export const LiveMap = ({ orders }: Props) => {
  // Center map on Bangalore (Swiggy HQ) or the first order
  const centerPos: [number, number] = [12.9716, 77.5946];

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-slate-300">
      <MapContainer center={centerPos} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {orders.map((order) => (
          <div key={order.id}>
            {/* 1. Pickup Marker (Restaurant) */}
            <Marker position={[order.pickupLocation.lat, order.pickupLocation.lng]}>
              <Popup>
                <div className="font-bold">Restaurant: {order.pickupLocation.address}</div>
                <div>Order: #{order.orderNumber}</div>
              </Popup>
            </Marker>

            {/* 2. Dropoff Marker (Customer) */}
            <Marker position={[order.dropoffLocation.lat, order.dropoffLocation.lng]}>
              <Popup>
                <div className="font-bold">Customer: {order.customerName}</div>
                <div>Status: {order.status}</div>
              </Popup>
            </Marker>

            {/* 3. The Route Line (Visualizing the path) */}
            <Polyline 
              positions={[
                [order.pickupLocation.lat, order.pickupLocation.lng],
                [order.dropoffLocation.lat, order.dropoffLocation.lng]
              ]}
              pathOptions={{ 
                color: order.status === 'DELIVERED' ? 'green' : 'blue', 
                weight: 4, 
                opacity: 0.6, 
                dashArray: order.status === 'PENDING' ? '10, 10' : undefined 
              }} 
            />
          </div>
        ))}
      </MapContainer>
    </div>
  );
};