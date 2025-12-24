import { Component, signal } from '@angular/core';

@Component({
  selector: 'yves-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('real-time-task-board');
}
