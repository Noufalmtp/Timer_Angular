import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Timer } from './timer/timer';

@Component({
  selector: 'app-root',
  imports: [Timer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'timer-apps';
}
