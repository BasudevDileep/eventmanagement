import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventSpeakersComponent } from './event-speakers';

describe('EventSpeakersComponent', () => {
  let component: EventSpeakersComponent;
  let fixture: ComponentFixture<EventSpeakersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventSpeakersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventSpeakersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
