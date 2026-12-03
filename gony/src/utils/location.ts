import { Place } from '../types';

const toRad = (value: number): number => (value * Math.PI) / 180;

/** Calcula la distancia aproximada en km entre dos coordenadas (Haversine). */
export const distanceKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const formatDistance = (km: number): string => {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
};

export const withDistance = (
  places: Place[],
  userLat: number,
  userLng: number,
): Array<Place & { distance: number }> =>
  places
    .map((p) => ({
      ...p,
      distance: distanceKm(userLat, userLng, p.latitude, p.longitude),
    }))
    .sort((a, b) => a.distance - b.distance);
