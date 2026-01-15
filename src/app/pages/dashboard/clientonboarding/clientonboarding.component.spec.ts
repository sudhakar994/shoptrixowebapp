import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientonboardingComponent } from './clientonboarding.component';

describe('ClientonboardingComponent', () => {
  let component: ClientonboardingComponent;
  let fixture: ComponentFixture<ClientonboardingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientonboardingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientonboardingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
