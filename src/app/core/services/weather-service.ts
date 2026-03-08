import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Weather } from '../models/weather';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {

  constructor(private http: HttpClient) {}

  getWeatherData(lat: number, lon: number): Observable<Weather> {
    return this.http.get<Weather>(`http://localhost:3000/api/weather/${lat}/${lon}`);
  }
}
