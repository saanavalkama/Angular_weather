import { Injectable, inject, effect, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthStore } from './auth-store';

export interface User{
  id: string,
  username: string
}

@Injectable({
  providedIn: 'root',
})
export class UserStore {
  private http = inject(HttpClient)
  private authStore = inject(AuthStore)

  readonly user = signal<User | null>(null)
  readonly isLoggedIn = signal<boolean>(false)

  setUser(user: User){
    this.user.set(user)
    this.isLoggedIn.set(true)
  }

  logout(){
    this.user.set(null)
    this.isLoggedIn.set(false)
    this.authStore.logout()
  }

  get currentUser(){
    return this.user
  }
}
