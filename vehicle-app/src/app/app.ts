import { Component, signal } from '@angular/core';
import { HomePage } from './home-page/home-page';
import { Header } from './header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [HomePage, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('retro-rentals');
}
