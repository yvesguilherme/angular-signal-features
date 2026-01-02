import { Component, computed, effect, OnDestroy, signal } from '@angular/core';
import { NgClass } from '@angular/common';

import { interval, Subscription } from 'rxjs';

import { FilterTaskByStatusPipe } from '../../pipes/filter-task-by-status-pipe';

export interface ITask {
  id: string;
  title: string;
  status: 'To Do' | 'In Progress' | 'Done';
}

@Component({
  selector: 'yves-task-board',
  imports: [
    FilterTaskByStatusPipe,
    NgClass
],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoard implements OnDestroy {
  boardName = signal('My Task Board');
  boardColumns = signal<ITask['status'][]>(['To Do', 'In Progress', 'Done']);
  hourlyUpdate = signal<string>('');
  private readonly intervalSubscription: Subscription;
  initialTasks: ITask[] = [
    { id: '1', title: 'Design UI Mockups', status: 'To Do' },
    { id: '2', title: 'Develop Login Feature', status: 'In Progress' },
    { id: '3', title: 'Test Payment Gateway', status: 'Done' },
    { id: '4', title: 'Write the documentation', status: 'To Do' },
  ];
  tasks = signal<ITask[]>(this.initialTasks);
  remainingTasks = computed(() => {
    return this.tasks()
      .filter(task => task.status === 'To Do')
      .length;
  });
  inProgress = computed(() => {
    return this.tasks()
      .filter(task => task.status === 'In Progress')
      .length;
  });
  completedTasks = computed(() => {
    return this.tasks()
      .filter(task => task.status === 'Done')
      .length;
  });

  constructor() {
    this.intervalSubscription = interval(1000)
      .subscribe(() => this.hourlyUpdate.set(new Date().toLocaleTimeString()));

    effect(() => {
      console.log(`The task list has changed. Current tasks:`, this.tasks());
    });
  }

  addTask(inputElement: HTMLInputElement): void {
    const title = inputElement.value.trim();

    if (title) {
      const newTask: ITask = {
        id: `${Date.now()}`,
        title,
        status: 'To Do'
      };

      this.tasks.update(currentTasks => [...currentTasks, newTask]);

      inputElement.value = '';
    }
  }

  updateTaskStatus(taskId: string, newStatus: ITask['status']): void {
    this.tasks.update(currentTasks => {
      return currentTasks.map(task => {
        if (task.id === taskId) {
          return { ...task, status: newStatus }
        }

        return task;
      });
    });
  }

  deleteTask(taskId: string): void {
    this.tasks.update(currentTasks => currentTasks.filter(task => task.id !== taskId));
  }

  ngOnDestroy(): void {
    this.intervalSubscription.unsubscribe();
  }
}
