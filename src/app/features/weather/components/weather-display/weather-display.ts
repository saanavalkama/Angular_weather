import { Component, inject } from '@angular/core';
import { WeatherStore } from '../../../../core/state/weather-store';
import { Observable} from 'rxjs';
import type { Weather } from '../../../../core/models/weather';
import { CommonModule } from '@angular/common';
import { Forecast } from '../../../../shared/components/forecast/forecast';
import { FavoritesStore } from '../../../../core/state/favorites-store';
import { LocationStateService } from '../../../../core/state/location-state';
import { UserStore } from '../../../../core/state/user-store';
import { SettingsStore } from '../../../../core/state/settings-store';
import { Spinner } from '../../../../shared/components/spinner/spinner';


@Component({
  selector: 'app-weather-display',
  imports: [CommonModule,Forecast,Spinner],
  standalone: true, 
  templateUrl: './weather-display.html',
  styleUrl: './weather-display.css',
})
export class WeatherDisplay {

  weatherStore = inject(WeatherStore)
  favoritesStore = inject(FavoritesStore)
  locationStore = inject(LocationStateService)
  userStore = inject(UserStore)
  settingsStore = inject(SettingsStore)

  addToFavorites(){
    const weather = this.weatherStore.weather()
    const coordinates = this.locationStore.coordinates()

    if(!weather || !coordinates) return

    this.favoritesStore.add({
      cityName: weather.name,
      latitude: coordinates.lat,
      longitude: coordinates.lon
    })
  }

  isFavorite():boolean{
    const city = this.weatherStore.weather()?.name
    if(!city) return false 
    return this.favoritesStore.all().some(
      f => f.cityName === city 
    )
  }

}
