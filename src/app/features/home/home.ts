import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocationStateService } from '../../core/state/location-state';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(
    private locationStore: LocationStateService,
    private router: Router
  ){}

  ngOnInit(): void {  
    const location = this.locationStore.coordinates();
  }

  goToApp():void{
    const location = this.locationStore.coordinates();
    this.router.navigate(['/app'],{ queryParams: { lat: location.lat, lon: location.lon } });
  }
}
