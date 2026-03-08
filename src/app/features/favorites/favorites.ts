import { Component, inject } from '@angular/core';
import { FavoritesStore, Favorite } from '../../core/state/favorites-store';
import { CommonModule } from '@angular/common';
import { LocationStateService } from '../../core/state/location-state';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorites',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {

  favoritesStore = inject(FavoritesStore)
  locationStore = inject(LocationStateService)
  router = inject(Router)

  constructor(){
    this.favoritesStore.load()
  }

  remove(id:string){
    this.favoritesStore.remove(id)
  }

  checkWeather(fav:Favorite){
    this.locationStore.setCoordinates(fav.latitude, fav.longitude)
    this.router.navigate(['/app'])
  }

}
