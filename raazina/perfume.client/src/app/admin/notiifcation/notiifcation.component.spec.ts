import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotiifcationComponent } from './notiifcation.component';

describe('NotiifcationComponent', () => {
  let component: NotiifcationComponent;
  let fixture: ComponentFixture<NotiifcationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotiifcationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NotiifcationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
