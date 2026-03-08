import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../../core/state/user-store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-nav',
  imports: [RouterLink, CommonModule],
  templateUrl: './page-nav.html',
  styleUrl: './page-nav.css',
})
export class PageNav {

  userStore = inject(UserStore)

  logout(){
    this.userStore.logout()
  }

}
