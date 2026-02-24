import { Routes } from '@angular/router';
import { TaskListComponent } from './components/task-list-component/task-list-component';

export const routes: Routes = [
    {
        path: '',
        component: TaskListComponent,
        title: 'Mis Tareas - Dashboard'
    },
];
