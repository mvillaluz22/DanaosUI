import { Component } from '@angular/core';
import { StudentAverage } from '../../models/student-average.model';
import { StudentService } from '../../services/student.service';
import * as XLSX from 'xlsx';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.scss',
})
export class StudentList {
  students: StudentAverage[] = [];

  constructor(
    private studentService: StudentService
  ) {}

  loadData() {
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (err) => {
        console.error('Error loading students', err);
      }
    });
  }

  exportToExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');
    XLSX.writeFile(workbook, 'students.xlsx');
  }

}
