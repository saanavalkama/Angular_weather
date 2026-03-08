import { Component, AfterViewInit, Output, EventEmitter, effect } from '@angular/core';
import * as L from 'leaflet';
import { LocationStateService } from '../../../../core/state/location-state';

@Component({
  selector: 'app-weather-map',
  imports: [],
  templateUrl: './weather-map.html',
  styleUrl: './weather-map.css',
})
export class WeatherMap implements AfterViewInit {

  private map!: L.Map;
  private marker?: L.Marker;
  
  @Output()
  mapClick = new EventEmitter<{lat:number, lon:number}>
  

  constructor(
    private locationStore: LocationStateService
  ){

    effect(()=>{
      const coords = this.locationStore.coordinates();
      if(!coords || !this.map){
        return;
      }
      this.map.setView([coords.lat, coords.lon], 10);
      if(this.marker){
        this.map.removeLayer(this.marker);
      }
      this.marker = L.marker([coords.lat, coords.lon]).addTo(this.map);
    })
  }

  ngAfterViewInit(): void {
    // Initialize the map after the view has been initialized
    this.initMap()
  }

  private initMap(): void {

    const initLoc = this.locationStore.coordinates() 

    this.map = L.map('map', {
      center: [ initLoc.lat, initLoc.lon ],
      zoom: 6
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);

    

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      this.mapClick.emit({
        lat: e.latlng.lat,
        lon: e.latlng.lng
      })
    });
  }

}
