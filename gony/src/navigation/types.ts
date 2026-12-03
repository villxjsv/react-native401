import { Place } from '../types';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Detail: { place: Place };
  Passes: undefined;
};
