import { Component } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { CourseAverage } from '../../models/course-average.model';
import { CourseService } from '../../services/course.service';


@Component({
  selector: 'app-course-chart',
  imports: [],
  templateUrl: './course-chart.html',
  styleUrl: './course-chart.scss',
})
export class CourseChart {

  courses: CourseAverage[] = [];
  
  constructor(
    private courseService: CourseService
  ) {}
  
  ngOnInit() {
    Chart.register(...registerables);

    this.courseService.getAll().subscribe({
      next: (data) => {
        this.courses = data;
        this.renderChart();
      },
      error: (err) => {
        console.error('Error loading courses', err);
      }
    });
  }

  private renderChart() {
    const labels = this.courses.map(c => c.courseName);
    const values = this.courses.map(c => c.averageGrade);

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Average Grade per Course',
          data: values,
          backgroundColor: '#36A2EB99'
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    };

    new Chart('courseChart', config);
  }


}
