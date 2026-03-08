import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { AuthStore } from '../../core/state/auth-store';
import { CommonModule } from '@angular/common';
import { UserStore } from '../../core/state/user-store';
import { FavoritesStore } from '../../core/state/favorites-store';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder)
  private authService = inject(AuthService)
  private authStore = inject(AuthStore)
  private router = inject(Router)
  private userStore = inject(UserStore)
  private favoritesStore = inject(FavoritesStore)

  loading = false 
  error:string | null = null

  form = this.fb.group({
    username:[''],
    password: ['']
  })

  submit(){
    if(this.form.invalid) return;
    const {username, password} = this.form.value

    this.loading = true
    this.error = null

    this.authService.login(username!, password!).subscribe({
      next: ({token,user}) => {
        this.authStore.setToken(token)
        this.userStore.setUser(user)
        this.favoritesStore.load()
        this.router.navigate(['/'])
      },
      error: err => {
        this.error = err.error?.error || 'Login failed'
        this.loading = false
      }
    })
  }

}
