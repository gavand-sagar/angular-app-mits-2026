import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsDemo2 } from './rxjs-demo-2';

describe('RxjsDemo2', () => {
  let component: RxjsDemo2;
  let fixture: ComponentFixture<RxjsDemo2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsDemo2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
