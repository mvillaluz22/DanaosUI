import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CourseAverage } from '../models/course-average.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(): Observable<CourseAverage[]> {
    return this.http.get<CourseAverage[]>(`${this.apiUrl}/courses`);
  }
}
