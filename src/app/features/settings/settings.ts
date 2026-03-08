import { Component, inject } from '@angular/core';
import { SettingsStore, Units } from '../../core/state/settings-store';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [RouterLink],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {

  settingsStore = inject(SettingsStore)

  setUnits(units: Units){
    this.settingsStore.setUnits(units)
  }

}
