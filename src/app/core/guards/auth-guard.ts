import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { UserStore } from '../state/user-store';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {

  private userStore = inject(UserStore)
  private router = inject(Router)

  canActivate():boolean{
    if(this.userStore.isLoggedIn()){
      return true
    }
    this.router.navigate(['/login'])
    return false
  }
  
}
