import { Routes } from '@angular/router';
import { StudentList } from './features/student-list/student-list';
import { CourseChart } from './features/course-chart/course-chart';

export const routes: Routes = [
  { path: 'students', component: StudentList },
  { path: 'courses', component: CourseChart },
  { path: '', redirectTo: '/students', pathMatch: 'full' }, // default route
  { path: '**', redirectTo: '/students' } // wildcard fallback
];
