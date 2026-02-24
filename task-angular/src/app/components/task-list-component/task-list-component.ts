import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskFormComponent } from '../task-form-component/task-form-component';
import { NotificacionService } from '../../services/notificacion-service';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-list-component',
  imports: [CommonModule, FormsModule, TaskFormComponent],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.css',
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  private notify = inject(NotificacionService);

  tasks = signal<any[]>([]);
  totalItems = signal(0);
  currentPage = signal(1);
  pageSize = signal(5);
  searchTerm = signal('');
  statusFilter = signal('');

  totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    console.log("prueba");
    this.taskService.getTasks(
      this.currentPage(),
      this.pageSize(),
      this.searchTerm(),
      this.statusFilter()
    ).subscribe({
      next: (res) => {
        console.log("prueba");
        this.tasks.set(res.data);
        this.totalItems.set(res.totalItems);
      },
      error: () => this.notify.show('Error al cargar las tareas', 'error')
    });
  }

  updateStatus(id: number, newStatus: string): void {
    this.taskService.updateTask(id, { status: newStatus }).subscribe({
      next: () => {
        this.notify.show(`Tarea actualizada a ${newStatus} ✅`);
        this.loadTasks();
      },
      error: (err) => {
        const errorMsg = err.error.message || 'Error al actualizar estado';
        this.notify.show(errorMsg, 'error');
      }
    });
  }

  onFilterChange() {
    this.currentPage.set(1);
    this.loadTasks();
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(v => v - 1);
      this.loadTasks();
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(v => v + 1);
      this.loadTasks();
    }
  }
}
