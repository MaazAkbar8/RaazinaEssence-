import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResitPassComponent } from './ResitPassComponent';

describe('ResitPassComponent', () => {
  let component: ResitPassComponent;
  let fixture: ComponentFixture<ResitPassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResitPassComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ResitPassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
