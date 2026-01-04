import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutsideZone } from './outside-zone';

describe('OutsideZone', () => {
  let component: OutsideZone;
  let fixture: ComponentFixture<OutsideZone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutsideZone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutsideZone);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
