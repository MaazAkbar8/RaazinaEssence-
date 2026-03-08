import { TestBed } from '@angular/core/testing';

import { TotalOrderService } from './total-order.service';

describe('TotalOrderService', () => {
  let service: TotalOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TotalOrderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
