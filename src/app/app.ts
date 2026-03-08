import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from "./shared/layout/footer/footer";
import { Header } from "./shared/layout/header/header";
import { PageNav } from './shared/layout/page-nav/page-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Header, PageNav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weather-app');
}
