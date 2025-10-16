import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicydashboardPage } from './policydashboard-page';

describe('PolicydashboardPage', () => {
  let component: PolicydashboardPage;
  let fixture: ComponentFixture<PolicydashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicydashboardPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicydashboardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
