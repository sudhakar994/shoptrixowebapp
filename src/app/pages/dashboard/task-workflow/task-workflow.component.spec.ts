import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskWorkflowComponent } from './task-workflow.component';

describe('TaskWorkflowComponent', () => {
  let component: TaskWorkflowComponent;
  let fixture: ComponentFixture<TaskWorkflowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskWorkflowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskWorkflowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
