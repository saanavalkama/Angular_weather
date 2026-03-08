import {Injectable, computed, effect} from "@angular/core";
import { signal } from "@angular/core";
import {WeatherService} from "../services/weather-service";
import {LocationStateService} from "./location-state";
import type {Weather} from "../models/weather";
import { EMPTY} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class WeatherStore { 

  readonly weather = signal<Weather | null>(null);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  constructor(
    private weatherService: WeatherService,
    private locationStateService: LocationStateService
  ){
    effect(() => {
      const coords = this.locationStateService.coordinates();
      if(!coords){
        return;
      }

      this.isLoading.set(true);
      this.error.set(null);

      this.weatherService.getWeatherData(coords.lat, coords.lon).subscribe({
        next: (data) => { 
          this.weather.set(data);
          this.isLoading.set(false);
          console.log(data)
        },
        error: (err) => {
          this.error.set('Failed to load weather data');
          this.isLoading.set(false);
        }
      });
    })
  }

  
   
  

}