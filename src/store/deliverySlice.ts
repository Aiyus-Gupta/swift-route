import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DeliveryOrder, DeliveryStatus } from '../types/delivery';

// 1. Define the State Shape
interface DeliveryState {
  orders: DeliveryOrder[];
  loading: boolean;
  activeFilter: DeliveryStatus | 'ALL';
}

// 2. Initial State (Mock Data simulating an API response)
const initialState: DeliveryState = {
  loading: false,
  activeFilter: 'ALL',
  orders: [
    {
      id: '101',
      orderNumber: 'SWIG-8821',
      customerName: 'Aiyus Gupta',
      status: 'IN_TRANSIT',
      pickupLocation: { lat: 12.9716, lng: 77.5946, address: 'Koramangala Social' },
      dropoffLocation: { lat: 12.9352, lng: 77.6245, address: 'HSR Layout Sector 4' },
      estimatedArrival: new Date().toISOString(),
      items: ['Makhana Pack', 'Dry Fruits Mix'],
    },
    {
      id: '102',
      orderNumber: 'SWIG-9943',
      customerName: 'Rahul Sharma',
      status: 'PENDING',
      pickupLocation: { lat: 12.9279, lng: 77.6271, address: 'Truffles, Indiranagar' },
      dropoffLocation: { lat: 12.9698, lng: 77.7500, address: 'Whitefield' },
      estimatedArrival: new Date().toISOString(),
      items: ['Chicken Biryani', 'Coke'],
    }
  ],
};

// 3. Create the Slice (The Logic)
const deliverySlice = createSlice({
  name: 'delivery',
  initialState,
  reducers: {
    // Action to update status
    updateStatus: (state, action: PayloadAction<{ id: string; status: DeliveryStatus }>) => {
      const order = state.orders.find(o => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
      }
    },
    // Action to filter the dashboard
    setFilter: (state, action: PayloadAction<DeliveryStatus | 'ALL'>) => {
      state.activeFilter = action.payload;
    }
  },
});

export const { updateStatus, setFilter } = deliverySlice.actions;
export default deliverySlice.reducer;