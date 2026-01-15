import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumecreateComponent } from './resumecreate.component';

describe('ResumecreateComponent', () => {
  let component: ResumecreateComponent;
  let fixture: ComponentFixture<ResumecreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumecreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumecreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
