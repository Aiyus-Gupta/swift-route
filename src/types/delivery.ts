export type DeliveryStatus = 'PENDING' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface DeliveryOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  status: DeliveryStatus;
  pickupLocation: Location;
  dropoffLocation: Location;
  estimatedArrival: string; // ISO Date string
  items: string[];
}