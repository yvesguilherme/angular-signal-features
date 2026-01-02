import { Component, signal } from '@angular/core';

import { TaskBoard } from "./components/task-board/task-board";
import { ClientDashboard } from "./components/client-dashboard/client-dashboard";

@Component({
  selector: 'yves-root',
  imports: [TaskBoard, ClientDashboard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('real-time-task-board');
}
