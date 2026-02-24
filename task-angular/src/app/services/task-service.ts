import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface TaskResponse {
  totalItems: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  data: any[];
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/tasks';

  getTasks(page: number, pageSize: number, search?: string, status?: string): Observable<TaskResponse> {
    let params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);

    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);

    return this.http.get<TaskResponse>(this.apiUrl, { params });
  }

  createTask(task: any): Observable<any> {
    return this.http.post(this.apiUrl, task);
  }

  updateTask(id: number, changes: Partial<{title: string, status: string}>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, changes);
  }
}
