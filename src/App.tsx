import { Truck, MapPin, Activity } from 'lucide-react';
import { useAppSelector, useAppDispatch } from './store/hook'; // Fixed import name 'hooks' (plural)
import { setFilter } from './store/deliverySlice';
import { DeliveryCard } from './components/DeliveryCard';
import { LiveMap } from './components/LiveMap';

function App() {
  // 1. Get data and dispatch from Redux Store
  const dispatch = useAppDispatch();
  const { orders, activeFilter } = useAppSelector((state) => state.delivery);

  // 2. The Logic: Filter the list based on which button is clicked
  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'ALL') return true;
    return order.status === activeFilter;
  });

  // 3. Stats Logic
  const activeCount = orders.filter(o => o.status === 'IN_TRANSIT' || o.status === 'PENDING').length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Truck className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SwiftRoute Orchestrator</h1>
            <p className="text-indigo-100 text-sm">Real-time Delivery Management System</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Stats & List */}
        <div className="lg:col-span-1 space-y-6">
          {/* Stats Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Active Deliveries</p>
                <h3 className="text-2xl font-bold text-slate-900">{activeCount}</h3>
              </div>
            </div>
          </div>

          {/* Filter Controls & Delivery List */}
          <div className="space-y-4">
            
            {/* The INTERACTIVE Filter Buttons */}
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold text-slate-700">Recent Orders</h2>
              <div className="flex gap-2">
                <button 
                  onClick={() => dispatch(setFilter('ALL'))}
                  className={`px-3 py-1 text-xs font-bold rounded-full border transition-colors ${
                    activeFilter === 'ALL' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  All
                </button>
                <button 
                  onClick={() => dispatch(setFilter('PENDING'))}
                  className={`px-3 py-1 text-xs font-bold rounded-full border transition-colors ${
                    activeFilter === 'PENDING' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Pending
                </button>
                 <button 
                  onClick={() => dispatch(setFilter('IN_TRANSIT'))}
                  className={`px-3 py-1 text-xs font-bold rounded-full border transition-colors ${
                    activeFilter === 'IN_TRANSIT' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Transit
                </button>
              </div>
            </div>

            {/* Render the FILTERED list, not the raw list */}
            {filteredOrders.map((order) => (
              <DeliveryCard key={order.id} order={order} />
            ))}
            
            {filteredOrders.length === 0 && (
              <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-400 text-sm">No orders found for this filter.</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Right Column: Map Visualization */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2 h-[600px] sticky top-24">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-indigo-600" />
            <h3 className="font-semibold text-slate-900">Live Logistics Map</h3>
          </div>
          
          {/* THE REAL MAP COMPONENT */}
          <div className="h-[500px] w-full bg-slate-100 rounded-lg overflow-hidden relative z-0">
             <LiveMap orders={filteredOrders} />
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;