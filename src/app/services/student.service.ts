import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { StudentAverage } from '../models/student-average.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(): Observable<StudentAverage[]> {
    return this.http.get<StudentAverage[]>(`${this.apiUrl}/students`);
  }

}
