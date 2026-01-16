import type { Location } from '../types/delivery';

// 1. The Math: Haversine Formula to calculate distance between two coords
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat1)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}

// 2. The "AI" Prediction Logic
export const predictETA = (pickup: Location, drop: Location, trafficFactor: 'LOW' | 'HIGH' = 'HIGH'): string => {
  const distanceKm = getDistanceFromLatLonInKm(pickup.lat, pickup.lng, drop.lat, drop.lng);
  
  // Assume average speed: 30km/h in city
  let speedKmH = 30;
  
  // "AI" Adjustment: Traffic slows us down
  if (trafficFactor === 'HIGH') {
    speedKmH = 15; 
  }

  const timeHours = distanceKm / speedKmH;
  const timeMinutes = Math.round(timeHours * 60);

  // Return formatted string (e.g., "15 mins (2.4 km)")
  return `${timeMinutes} mins (${distanceKm.toFixed(1)} km)`;
};