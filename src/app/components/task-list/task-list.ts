import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent {

  constructor(
    public taskService: TaskService,
    private router: Router
  ) {}

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }

  editTask(id: number): void {
    this.router.navigate(['/edit-task', id]);
  }

}