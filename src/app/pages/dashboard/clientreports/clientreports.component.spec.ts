import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientreportsComponent } from './clientreports.component';

describe('ClientreportsComponent', () => {
  let component: ClientreportsComponent;
  let fixture: ComponentFixture<ClientreportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientreportsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientreportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
