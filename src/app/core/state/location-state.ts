import { Injectable, signal} from '@angular/core';
import type { Coordinates } from '../models/coordinates';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class LocationStateService {

  readonly coordinates = signal<Coordinates>({
    lat: 51.5074,
    lon: -0.1278
  });

  setCoordinates(lat: number, lon: number): void {
    this.coordinates.set({ lat, lon });
  }
}
