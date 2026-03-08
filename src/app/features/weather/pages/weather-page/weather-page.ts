import { Component, effect, inject } from '@angular/core';
import { WeatherMap } from "../../components/weather-map/weather-map";
import { WeatherDisplay } from "../../components/weather-display/weather-display";
import { WeatherSearch } from "../../components/weather-search/weather-search";
import { LocationStateService } from '../../../../core/state/location-state';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { UserStore } from '../../../../core/state/user-store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-page',
  imports: [WeatherMap, WeatherDisplay, WeatherSearch, RouterLink, CommonModule],
  templateUrl: './weather-page.html',
  styleUrl: './weather-page.css',
})
export class WeatherPage {

  userStore = inject(UserStore)
  private locationStore = inject(LocationStateService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)

  
  constructor() {
    this.route.queryParams.subscribe(params => {
      const lat = Number(params['lat'])
      const lon = Number(params['lon'])

      if(!isNaN(lat) && !isNaN(lon)){
        this.locationStore.setCoordinates(lat,lon)
      }
    })
  }


updateLocation(lat: number, lon: number) {

  
  this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { lat, lon },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  
}


}
