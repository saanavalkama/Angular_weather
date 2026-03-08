import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ForecastDay } from '../forecast-day/forecast-day';
import type { ForecastDay as ForecastDayType } from '../../../core/models/weather';

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [CommonModule, ForecastDay],
  templateUrl: './forecast.html',
  styleUrl: './forecast.css',
})
export class Forecast {
  @Input({required: true}) forecastDays!:ForecastDayType[];
}
