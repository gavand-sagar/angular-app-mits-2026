import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnPushDemo } from './on-push-demo';

describe('OnPushDemo', () => {
  let component: OnPushDemo;
  let fixture: ComponentFixture<OnPushDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnPushDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnPushDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
