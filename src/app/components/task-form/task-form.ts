import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent implements OnInit {

  taskForm: FormGroup;
  editMode = false;
  taskId = 0;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      status: ['Pending', Validators.required]
    });
  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editMode = true;
      this.taskId = Number(id);

      const task = this.taskService.getTaskById(this.taskId);

      if (task) {
        this.taskForm.patchValue(task);
      }
    }
  }

  onSubmit(): void {

    if (this.taskForm.invalid) {
      return;
    }

    if (this.editMode) {

      const updatedTask: Task = {
        id: this.taskId,
        ...this.taskForm.value
      };

      this.taskService.updateTask(updatedTask);

    } else {

      this.taskService.addTask(this.taskForm.value);

    }

    this.router.navigate(['/tasks']);
  }

}