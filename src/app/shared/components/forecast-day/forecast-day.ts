import { Component, inject, Input } from '@angular/core';
import type { ForecastDay as ForecastDayType } from '../../../core/models/weather';
import { SettingsStore } from '../../../core/state/settings-store';

@Component({
  selector: 'app-forecast-day',
  standalone: true,
  imports: [],
  templateUrl: './forecast-day.html',
  styleUrl: './forecast-day.css',
})
export class ForecastDay {
  @Input({required: true}) day!: ForecastDayType;
  @Input({required: true}) index!: number;

  settingsStore = inject(SettingsStore)

  
}
