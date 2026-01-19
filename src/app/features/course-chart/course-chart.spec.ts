import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseChart } from './course-chart';

describe('CourseChart', () => {
  let component: CourseChart;
  let fixture: ComponentFixture<CourseChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
