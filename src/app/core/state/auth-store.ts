import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  
  private readonly token = signal<string | null>(
    localStorage.getItem('token')
  )

  readonly isAuthenticated = computed(()=> !!this.token())

  setToken(token:string){
    this.token.set(token)
    localStorage.setItem('token',token)
  }

  logout(){
    this.token.set(null)
    localStorage.removeItem('token')
  }

  getToken(){
    return this.token()
  }
}
