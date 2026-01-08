import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar-component";
import { HomeComponent } from './components/home/home.component';

@Component({
  selector: 'app-root',
  imports:
  [
    RouterOutlet,
    NavbarComponent,
    HomeComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('client-app-ui');
}
