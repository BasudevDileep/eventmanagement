import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventScheduleComponent } from './event-schedule';

describe('EventScheduleComponent', () => {
  let component: EventScheduleComponent;
  let fixture: ComponentFixture<EventScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventScheduleComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
