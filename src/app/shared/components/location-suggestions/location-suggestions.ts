import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-location-suggestions',
  imports: [CommonModule],
  templateUrl: './location-suggestions.html',
  styleUrl: './location-suggestions.css',
})
export class LocationSuggestions {

  @Input() suggestions: any[] = [];
  @Output() selectLocation = new EventEmitter<{lat:number, lon:number}>();

  select(s: {latitude:number, longitude: number}){
    console.log('click')
    this.selectLocation.emit({lat:s.latitude, lon:s.longitude})
  }

}
