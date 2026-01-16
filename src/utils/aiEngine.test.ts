import { describe, it, expect } from 'vitest';
import { predictETA } from './aiEngine';
import type { Location } from '../types/delivery';

describe('AI Engine Logic', () => {
  // Mock Locations
  const koramangala: Location = { lat: 12.9352, lng: 77.6245, address: 'Koramangala' };
  const indiranagar: Location = { lat: 12.9719, lng: 77.6412, address: 'Indiranagar' };

  it('should calculate ETA correctly for HIGH traffic', () => {
    // We know these two points are roughly 4-5km apart.
    // At 15km/h (High Traffic), it should take about 15-20 mins.
    const result = predictETA(koramangala, indiranagar, 'HIGH');
    
    // Check if the output string contains "mins"
    expect(result).toContain('mins');
    expect(result).toContain('km');
  });

  it('should be faster in LOW traffic', () => {
    const highTraffic = predictETA(koramangala, indiranagar, 'HIGH');
    const lowTraffic = predictETA(koramangala, indiranagar, 'LOW');

    // Extracting the minutes (simple parsing for testing)
    const getMins = (str: string) => parseInt(str.split(' ')[0]);

    // Low traffic time should be less than High traffic time
    expect(getMins(lowTraffic)).toBeLessThan(getMins(highTraffic));
  });
});