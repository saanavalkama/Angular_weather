import { Injectable, signal } from '@angular/core';

export type Units = 'metric' | 'imperial'

@Injectable({
  providedIn: 'root',
})
export class SettingsStore {
  
  private readonly units = signal<Units>(
    localStorage.getItem('units') as Units || 'metric'
  )

  readonly units$ = this.units

  setUnits(units: Units){
    this.units.set(units)
    localStorage.setItem('units', units)
  }

  isMetric(){
    return this.units() === 'metric'
  }

  isImperial(){
    return this.units() === 'imperial'
  }
}
