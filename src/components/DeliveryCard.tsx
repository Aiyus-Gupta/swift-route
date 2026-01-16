import { Package, MapPin, Clock } from 'lucide-react';
import type { DeliveryOrder } from '../types/delivery';
import { predictETA } from '../utils/aiEngine';

interface Props {
  order: DeliveryOrder;
}

export const DeliveryCard = ({ order }: Props) => {
  // 1. Calculate the AI prediction here (in the main scope)
  const smartETA = predictETA(order.pickupLocation, order.dropoffLocation, 'HIGH');

  // Helper to color-code the status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'bg-green-100 text-green-700 border-green-200';
      case 'IN_TRANSIT': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'PENDING': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-bold text-slate-400">#{order.orderNumber}</span>
          <h3 className="font-semibold text-slate-900">{order.customerName}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
          {order.status.replace('_', ' ')}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Package className="w-4 h-4 text-slate-400 mt-1" />
          <p className="text-sm text-slate-600">{order.items.join(', ')}</p>
        </div>
        
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-slate-400 mt-1" />
          <div>
            <p className="text-xs text-slate-400">Drop Location</p>
            <p className="text-sm text-slate-600 truncate w-48">{order.dropoffLocation.address}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
            <Clock className="w-3 h-3 text-slate-400" />
            <span className="text-xs text-slate-500 font-medium text-indigo-600">
              AI Estimated: {smartETA}
            </span>
        </div>
      </div>
    </div>
  );
};