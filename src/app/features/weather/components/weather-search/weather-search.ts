import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule} from '@angular/forms';
import { debounceTime, switchMap, filter, distinctUntilChanged, finalize } from 'rxjs/operators';
import { LocationService } from '../../../../core/services/location-service';
import { LocationSuggestions } from '../../../../shared/components/location-suggestions/location-suggestions';
import {of} from 'rxjs';
import { LocationStateService } from '../../../../core/state/location-state';

@Component({
  selector: 'app-weather-search',
  imports: [ReactiveFormsModule, LocationSuggestions],
  templateUrl: './weather-search.html',
  styleUrl: './weather-search.css',
})
export class WeatherSearch implements OnInit {
  searchControl = new FormControl<string>("", { nonNullable: true });
  searchResults: any[] = [];
  isLoading = false;

  constructor(
    private locationService: LocationService,
    private locationStore: LocationStateService
  ) {}

  @Output()
  locationSelected = new EventEmitter<{lat: number, lon:number}>

  onSelect(coords: {lat:number, lon:number}){
    this.locationSelected.emit(coords)
  }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => {
        if (query.length < 3) {
          this.searchResults = [];
          this.isLoading = false;
          return of([]);
        }
        this.isLoading = true;
        return this.locationService.searchLocations(query).pipe(
          finalize(()=>(this.isLoading = false))
        );
      })
    ).subscribe({next: (results) => {
        this.searchResults = results;
      },
      error: (err) => {
        console.error('Error fetching location suggestions', err);
        this.searchResults = [];
      }
    });
  }

  


}

