import { TestBed } from '@angular/core/testing';

import { RxjsDemo } from './rxjs-demo';

describe('RxjsDemo', () => {
  let service: RxjsDemo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RxjsDemo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
