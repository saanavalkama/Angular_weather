import { Component , inject} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';
import {Router} from '@angular/router'
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  private fb = inject(FormBuilder)
  private authService = inject(AuthService)
  private router = inject(Router)

  form = this.fb.group({
    username:[''],
    password:['']
  })

  loading = false
  error: string | null = null

  submit(){
    if (this.form.invalid) return

    const {username, password} = this.form.value
    this.loading = true
    this.error = null
    this.authService.register(username!, password!).subscribe({
      next:()=>{
        this.router.navigate(['/login'])
      },
      error:err=>{
        this.error = err.error?.error || "Registration failed"
        this.loading = false
      }

    })
  }

  

}
