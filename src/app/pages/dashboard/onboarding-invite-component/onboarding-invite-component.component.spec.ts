import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnboardingInviteComponentComponent } from './onboarding-invite-component.component';

describe('OnboardingInviteComponentComponent', () => {
  let component: OnboardingInviteComponentComponent;
  let fixture: ComponentFixture<OnboardingInviteComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnboardingInviteComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnboardingInviteComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
