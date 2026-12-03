export type PlaceType = 'event' | 'poi' | 'service';
export type PlaceCategory =
  | 'Cultural'
  | 'Recreativo'
  | 'Comercial'
  | 'Cerrajería'
  | 'Plomería'
  | 'Electricidad'
  | 'Mecánica ligera'
  | 'Sitio de interés';

export interface Place {
  id: string;
  type: PlaceType;
  category: PlaceCategory;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  address: string;
  schedule: string;
  contact: string;
  verified: boolean;
  city: 'Nanchital' | 'Coatzacoalcos' | 'Minatitlán';
}

export interface Pass {
  id: string;
  placeId: string;
  placeTitle: string;
  placeAddress: string;
  placeSchedule: string;
  createdAt: string;
  qrPayload: string;
  status: 'active' | 'used';
}

export interface User {
  name: string;
  email: string;
}
