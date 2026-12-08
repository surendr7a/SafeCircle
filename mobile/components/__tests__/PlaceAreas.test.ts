jest.mock('@/lib/supabase', () => ({ supabase: {} }));
jest.mock('react-native-maps', () => ({ Circle: 'Circle', Marker: 'Marker' }));

import { labelSpot, placeAt } from '../PlaceAreas';

const home = { id: 'h', name: 'Home', latitude: 35.8, longitude: -90.7, radius_meters: 150 };

describe('labelSpot', () => {
  it('puts the label on the bottom edge of the ring, not on the middle', () => {
    const spot = labelSpot(home);
    expect(spot.longitude).toBe(home.longitude);
    expect(spot.latitude).toBeLessThan(home.latitude);
    // ~150 m south: the spot is on the ring, so it still counts as inside the place.
    expect(placeAt([home], spot)?.id).toBe('h');
    expect(placeAt([home], { latitude: spot.latitude - 0.0002, longitude: spot.longitude })).toBeNull();
  });
});
