import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task-service';
import { NotificacionService } from '../../services/notificacion-service';

@Component({
  selector: 'app-task-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-component.html',
  styleUrl: './task-form-component.css',
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private notify = inject(NotificacionService);

  taskCreated = output<void>();
  currentTasks = input<any[]>([]);

  taskForm = this.fb.group({
    user_id: [1],
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    priority: ['medium'],
    due_date: [new Date().toISOString().split('T')[0], Validators.required]
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const newTitle = this.taskForm.value.title?.trim().toLowerCase();

      const isDuplicate = this.currentTasks().some(
        task => task.title.toLowerCase() === newTitle
      );

      if (isDuplicate) {
        this.notify.show('Ya existe una tarea con este nombre en la página actual', 'error');
        return;
      }

      this.taskService.createTask(this.taskForm.value).subscribe({
        next: () => {
          this.notify.show('¡Tarea creada con éxito! 🚀');
          this.taskForm.reset();
          this.taskCreated.emit();
        },
        error: (err) => this.notify.show(err.error.message || 'Error al crear', 'error')
      });
    }
  }
}
