import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Navbarcomponent } from './navbarcomponent/navbarcomponent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet  , Footer , Navbarcomponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('parsa-gold');
}
